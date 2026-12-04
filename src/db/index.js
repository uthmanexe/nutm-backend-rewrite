import Papa from "papaparse";
import db from "./db.js";


const spreadsheetID = String(process.env.SPREADSHEET_ID);

const courses = [
    { title: "Computer Programming I", gid: 617713630, credits: 3, courseCode: "NUT COS 201", level: "200 Level", semester: "1st Semester" },
    { title: "Introduction to Programming With Python", gid: 0, credits: 3, courseCode: "NUT COS 202", level: "200 Level", semester: "1st Semester" },
    { title: "Logic, Philosophy and Human Existence", gid: 1881883408, credits: 2, courseCode: "NUT PHI 201", level: "200 Level", semester: "1st Semester" },
    { title: "Digital Logic Design", gid: 772831401, credits: 2, courseCode: "NUT ECE 201", level: "200 Level", semester: "1st Semester" },
    { title: "Design Thinking", gid: 1733640292, credits: 1, courseCode: "NUT DES 101", level: "200 Level", semester: "1st Semester" },
    { title: "Science&Technology of African Development", gid: 2073623596, credits: 2, courseCode: "NUT ANT 201", level: "200 Level", semester: "1st Semester" },
    { title: "Contemporary African Politics", gid: 1985932010, credits: 2, courseCode: "NUT POL 201", level: "200 Level", semester: "1st Semester" },
    { title: "Mathematics For Managers", gid: 1250696834, credits: 3, courseCode: "NUT MAT 201", level: "200 Level", semester: "1st Semester" },
    { title: "Mathematical Methods I", gid: 1493244075, credits: 3, courseCode: "NUT MAT 202", level: "200 Level", semester: "1st Semester" },
    { title: "Discrete Structures", gid: 507288555, credits: 2, courseCode: "NUT COS 203", level: "200 Level", semester: "1st Semester" },
];

const PERIODS_PER_WEEK = 3;

function getPercentage(present, total) {
    if (total === 0) return 0;

    return Number(((present / total) * 100).toFixed(2));
}

function getAttendanceValue(value) {
    const status = String(value ?? "").trim().toLowerCase();

    if (status === "present") return 1;
    if (status === "absent") return 0;

    return null;
}

function getWeeklyAttendance(attendance) {
    const weeklyAttendance = {};

    for (let i = 0; i < attendance.length; i += PERIODS_PER_WEEK) {
        const week = Math.floor(i / PERIODS_PER_WEEK) + 1;

        weeklyAttendance[`Week ${week}`] = attendance.slice(
            i,
            i + PERIODS_PER_WEEK
        );
    }

    return weeklyAttendance;
}

async function fetchCourse(course) {
    const url =
        `https://docs.google.com/spreadsheets/d/${spreadsheetID}` +
        `/export?format=csv&gid=${course.gid}`;

    console.log(`Fetching ${course.title}...`);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Failed to fetch ${course.title}: ${response.status}`
        );
    }

    const csv = await response.text();

    const parsed = Papa.parse(csv, {
        skipEmptyLines: "greedy",
        worker: false,
    });

    if (parsed.errors.length) {
        console.warn(`CSV parsing warnings for ${course.title}:`, parsed.errors);
    }

    return parsed.data
        .map((row) => {
            const matricNumber = String(row[3] ?? "").trim();
            let level, semester;

            if (
                !matricNumber ||
                !Number.isInteger(Number(matricNumber))
            ) {
                return null;
            }

            const firstName = row[1]?.trim() ?? "";
            const lastName = row[2]?.trim() ?? "";

            const rawAttendance = row.slice(4).map((value) =>
                String(value ?? "").trim()
            );

            const attendance = rawAttendance.map(getAttendanceValue);

            const totalPresent = attendance.filter(
                (value) => value === 1
            ).length;

            const totalAttendablePeriods = attendance.filter(
                (value) => value !== null
            ).length;

            const actualAttendancePercentage = getPercentage(
                totalPresent,
                totalAttendablePeriods
            );

            return {
                matricNumber,
                firstName,
                lastName,
                level: course.level,
                semester: course.semester,

                courseSummary: {
                    courseName: course.title,
                    courseCode: course.courseCode,
                    displayName: `${course.title}`.trim(),
                    credits: course.credits,

                    totalPresent: String(totalPresent),
                    totalPeriods: String(totalAttendablePeriods),
                    totalAttendablePeriods,

                    totalAttendancePercentage:
                        `${actualAttendancePercentage}%`,

                    actualAttendancePercentage,

                    level: course.level,
                    semester: course.semester,

                    weeklyAttendance:
                        getWeeklyAttendance(attendance),
                },
            };
        })
        .filter(Boolean);
}

function buildStudentProfiles(courseResults) {
    const students = new Map();

    for (const { course, records } of courseResults) {
        for (const record of records) {
            const {
                matricNumber,
                firstName,
                lastName,
                level,
                semester,
                courseSummary,
            } = record;

            if (!students.has(matricNumber)) {
                students.set(matricNumber, {
                    serialNumber: `${firstName} ${lastName}`
                        .trim()
                        .toLowerCase(),

                    firstName,
                    lastName,

                    department: "Computer Science",

                    courses: [],

                    lastUpdated: new Date().toISOString(),
                });
            }
            const student = students.get(matricNumber);
            student.firstName ||= firstName;
            student.lastName ||= lastName;
            student.courses.push(courseSummary);
        }
    }

    return [...students.values()].sort((a, b) =>
        a.firstName.localeCompare(b.firstName)
    );
}

async function fetchData() {
    try {
        console.log("Starting attendance sync...");

        const courseResults = await Promise.all(
            courses.map(async (course) => ({
                course,
                records: await fetchCourse(course),
            }))
        );

        const studentProfiles =
            buildStudentProfiles(courseResults);

        db.data.studentProfiles = studentProfiles;

        await db.write();

        console.log("Attendance sync completed successfully.");
        console.log(`Courses fetched: ${courseResults.length}`);
        console.log(`Students found: ${studentProfiles.length}`);

        return studentProfiles;
    } catch (error) {
        console.error("Attendance sync failed:", error);
        throw error;
    }
}

export default fetchData