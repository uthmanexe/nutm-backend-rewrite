import Papa from "papaparse";
import db from "./db.js";

const SPREADSHEETS = {
    CSC: process.env.SPREADSHEET_ID_CSC,
    CYB: process.env.SPREADSHEET_ID_CYB,
    IT: process.env.SPREADSHEET_ID_IT,
};

const DEPARTMENT_NAMES = {
    CSC: "Computer Science",
    CYB: "Cyber Security",
    IT: "Information Technology",
};


const CSC_Courses = [
    {
        title: "Computer Programming I",
        gid: 617713630,
        credits: 3,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Introduction to Programming With Python",
        gid: 0,
        credits: 3,
        courseCode: "NUT-COS 204",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Logic, Philosophy and Human Existence",
        gid: 1881883408,
        credits: 2,
        courseCode: "GST 212",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Digital Logic Design",
        gid: 772831401,
        credits: 2,
        courseCode: "IFT 211",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Design Thinking",
        gid: 1733640292,
        credits: 2,
        courseCode: "NUT-MAN 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Science&Technology of African Development",
        gid: 2073623596,
        credits: 2,
        courseCode: "NUT ANT 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Contemporary African Politics",
        gid: 1985932010,
        credits: 2,
        courseCode: "NUT-SSC 213",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Mathematics For Managers",
        gid: 1250696834,
        credits: 2,
        courseCode: "NUT-MTH 217",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Mathematical Methods I",
        gid: 1493244075,
        credits: 2,
        courseCode: "MTH 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Discrete Structures",
        gid: 507288555,
        credits: 2,
        courseCode: "CSC 203",
        level: "200 Level",
        semester: "1st Semester",
    },
];

const CYB_Courses = [
    {
        title: "System Analysis and Design",
        gid: 0,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Assembly Language Programming",
        gid: 695257401,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Computer Programming I",
        gid: 617713630,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Logic, Philosophy and Human Existence",
        gid: 1881883408,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Contemporary African Politics",
        gid: 1985932010,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Introduction to Cybersecurity and Strategy",
        gid: 904614035,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Science&Technology of African Development",
        gid: 2073623596,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Mathematics for Managers",
        gid: 1250696834,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Design thinking",
        gid: 1733640292,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
];

const IT_Courses = [
    {
        title: "Data Processing, imaging and animation",
        gid: 0,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Computer Programming I",
        gid: 617713630,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Logic, Philosophy and Human Existence",
        gid: 1881883408,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Contemporary African Politics",
        gid: 1985932010,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Digital Logic Design",
        gid: 772831401,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Science&Technology of African Development",
        gid: 2073623596,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Mathematics for Manager",
        gid: 1250696834,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Design Thinking",
        gid: 1733640292,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Introduction to Web Technologies",
        gid: 1493244075,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
    {
        title: "Introduction to Information Technology",
        gid: 507288555,
        credits: 2,
        courseCode: "COS 201",
        level: "200 Level",
        semester: "1st Semester",
    },
];


const courses = [
    ...CSC_Courses.map((course) => ({
        ...course,
        spreadsheet: "CSC",
    })),

    ...CYB_Courses.map((course) => ({
        ...course,
        spreadsheet: "CYB",
    })),

    ...IT_Courses.map((course) => ({
        ...course,
        spreadsheet: "IT",
    })),
];

function validateConfiguration ()
{
    for (const [department, id] of Object.entries(SPREADSHEETS)) {
        if (!id || !String(id).trim()) {
            throw new Error(
                `Missing SPREADSHEET_ID_${department} in your .env file`
            );
        }

        if (!/^[a-zA-Z0-9_-]+$/.test(String(id).trim())) {
            throw new Error(
                `Invalid spreadsheet ID configured for ${department}`
            );
        }
    }
}

function validateCourses ()
{
    const seen = new Set();

    for (const course of courses) {
        if (!SPREADSHEETS[course.spreadsheet]) {
            throw new Error(
                `Invalid spreadsheet assignment: ${course.title}`
            );
        }

        if (
            !Number.isInteger(Number(course.gid)) ||
            Number(course.gid) < 0
        ) {
            throw new Error(
                `Invalid GID for ${course.title}: ${course.gid}`
            );
        }

        if (
            !course.title?.trim() ||
            !course.courseCode?.trim() ||
            !course.level?.trim() ||
            !course.semester?.trim()
        ) {
            throw new Error(
                `Incomplete course metadata for GID ${course.gid}`
            );
        }

        if (
            !Number.isInteger(Number(course.credits)) ||
            Number(course.credits) <= 0
        ) {
            throw new Error(
                `Invalid credits for ${course.title}`
            );
        }

        const key = `${course.spreadsheet}:${course.gid}`;

        if (seen.has(key)) {
            throw new Error(
                `Two courses are assigned to the same spreadsheet tab: ${key}`
            );
        }

        seen.add(key);
    }
}

function getPercentage (present, total)
{
    if (total === 0) return 0;

    return Number(((present / total) * 100).toFixed(2));
}

function getAttendanceValue (value)
{
    const status = String(value ?? "").trim().toLowerCase();

    if (status === "present") return 1;
    if (status === "absent") return 0;

    return null;
}

function getWeeklyAttendance (attendance, credits)
{
    const weeklyAttendance = {};

    const periodsPerWeek = Number(credits);

    if (
        !Number.isInteger(periodsPerWeek) ||
        periodsPerWeek <= 0
    ) {
        throw new Error(`Invalid course credits: ${credits}`);
    }

    for (let i = 0; i < attendance.length; i += periodsPerWeek) {
        const week = Math.floor(i / periodsPerWeek) + 1;

        weeklyAttendance[`Week ${week}`] = attendance.slice(
            i,
            i + periodsPerWeek
        );
    }

    return weeklyAttendance;
}

async function fetchGoogleSheet (course)
{
    const spreadsheetId = String(
        SPREADSHEETS[course.spreadsheet]
    ).trim();

    const url = new URL(
        `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/export`
    );

    url.searchParams.set("format", "csv");
    url.searchParams.set("gid", String(course.gid));

    console.log(
        `Fetching ${course.title} [${course.courseCode}] from ${course.spreadsheet}...`
    );

    let response;

    try {
        response = await fetch(url, {
            redirect: "follow",
            signal: AbortSignal.timeout(30000),
        });
    } catch (error) {
        throw new Error(
            `Network error fetching ${course.title}: ${error.message}`
        );
    }

    const contentType = response.headers.get("content-type") || "";
    const responseText = await response.text();

    if (!response.ok) {
        throw new Error(
            [
                "Google Sheets request failed.",
                `Course: ${course.title}`,
                `Department: ${course.spreadsheet}`,
                `GID: ${course.gid}`,
                `HTTP status: ${response.status}`,
                `Response: ${responseText.slice(0, 300)}`,
            ].join("\n")
        );
    }

    if (
        contentType.includes("text/html") ||
        /^\s*<!doctype html/i.test(responseText) ||
        /^\s*<html/i.test(responseText)
    ) {
        throw new Error(
            [
                "Google returned HTML instead of CSV.",
                `Course: ${course.title}`,
                `Department: ${course.spreadsheet}`,
                `GID: ${course.gid}`,
                "Check the spreadsheet ID, sharing permissions, and GID.",
            ].join("\n")
        );
    }

    return responseText;
}

async function fetchCourse (course)
{
    const csv = await fetchGoogleSheet(course);

    const parsed = Papa.parse(csv, {
        skipEmptyLines: "greedy",
        worker: false,
    });

    if (parsed.errors.length) {
        console.warn(
            `CSV parsing warnings for ${course.title}:`,
            parsed.errors
        );
    }

    if (!parsed.data.length) {
        throw new Error(
            `No rows found for ${course.title}. Check its GID.`
        );
    }

    const records = parsed.data
        .map((row) =>
        {
            const matricNumber = String(row[3] ?? "").trim();


            if (
                !matricNumber ||
                !/^\d+$/.test(matricNumber)
            ) {
                return null;
            }

            const firstName = String(row[1] ?? "").trim();
            const lastName = String(row[2] ?? "").trim();

            if (!firstName && !lastName) {
                return null;
            }

            const rawAttendance = row.slice(4).map((value) =>
                String(value ?? "").trim()
            );

            const attendance = rawAttendance.map(
                getAttendanceValue
            );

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

                courseSummary: {
                    courseName: course.title,
                    courseCode: course.courseCode,
                    displayName: course.title,
                    credits: Number(course.credits),

                    totalPresent: String(totalPresent),
                    totalPeriods: String(totalAttendablePeriods),
                    totalAttendablePeriods,

                    totalAttendancePercentage:
                        `${actualAttendancePercentage}%`,

                    actualAttendancePercentage,

                    level: course.level,
                    semester: course.semester,

                    weeklyAttendance: getWeeklyAttendance(
                        attendance,
                        course.credits
                    ),
                },
            };
        })
        .filter(Boolean);

    if (!records.length) {
        throw new Error(
            `No valid student records found for ${course.title}. Check the CSV column positions.`
        );
    }

    console.log(
        `Fetched ${records.length} students for ${course.title}.`
    );

    return records;
}


function buildStudentProfiles (courseResults)
{
    const students = new Map();

    for (const { course, records } of courseResults) {
        const department = DEPARTMENT_NAMES[course.spreadsheet];

        for (const record of records) {
            const {
                matricNumber,
                firstName,
                lastName,
                courseSummary,
            } = record;

            if (!students.has(matricNumber)) {
                students.set(matricNumber, {
                    serialNumber: `${firstName} ${lastName}`
                        .trim()
                        .toLowerCase(),

                    matricNumber,

                    firstName,
                    lastName,

                    department,

                    courses: [],

                    lastUpdated: new Date().toISOString(),
                });
            }

            const student = students.get(matricNumber);

            if (student.department !== department) {
                throw new Error(
                    `Student ${matricNumber} appears in both ${student.department} and ${department}.`
                );
            }

            student.firstName ||= firstName;
            student.lastName ||= lastName;

            const courseKey = [
                courseSummary.courseCode.trim().toLowerCase(),
                courseSummary.courseName.trim().toLowerCase(),
            ].join(":");

            const duplicateCourse = student.courses.some(
                (existing) =>
                {
                    const existingKey = [
                        existing.courseCode.trim().toLowerCase(),
                        existing.courseName.trim().toLowerCase(),
                    ].join(":");

                    return existingKey === courseKey;
                }
            );

            if (!duplicateCourse) {
                student.courses.push(courseSummary);
            }
        }
    }

    return [...students.values()].sort((a, b) =>
        a.firstName.localeCompare(b.firstName)
    );
}

async function fetchData ()
{
    try {
        console.log("\nStarting attendance synchronization...\n");

        validateConfiguration();
        validateCourses();

        console.log(`Configured courses: ${courses.length}`);


        const courseResults = await Promise.all(
            courses.map(async (course) => ({
                course,
                records: await fetchCourse(course),
            }))
        );


        const studentProfiles = buildStudentProfiles(courseResults);

        if (!studentProfiles.length) {
            throw new Error(
                "No student profiles were generated. Database was not updated."
            );
        }


        if (!db.data) {
            throw new Error(
                "Database is not initialized. Check your db.js configuration."
            );
        }


        db.data.studentProfiles = studentProfiles;

        await db.write();


        console.log("\nAttendance synchronization completed.");
        console.log("------------------------------------------");

        console.log(`Total courses: ${courseResults.length}`);

        for (const [department, departmentName] of Object.entries(
            DEPARTMENT_NAMES
        )) {
            const count = courses.filter(
                (course) => course.spreadsheet === department
            ).length;

            console.log(`${departmentName}: ${count} courses`);
        }

        console.log(`Total students: ${studentProfiles.length}`);

        console.log("------------------------------------------\n");

        return studentProfiles;
    } catch (error) {
        console.error("\nAttendance synchronization failed:");
        console.error(error.message);

        throw error;
    }
}

export default fetchData;
