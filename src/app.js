
import { Hono } from "hono";
import db from "./db/db.js";

const app = new Hono();

app.get("/", (c) => {
    return c.json({
        message: "NUTM Attendance API",
        status: "running"
    });
});

app.get("/attendance/students", async (c) => {
    await db.read();
    console.log(db.data.studentProfiles.length)
    return c.json({
        total: db.data.studentProfiles.length,
        lastUpdated: db.data.studentProfiles[0]["lastUpdated"],
        students: db.data.studentProfiles
    });
});

app.get("/:identifier", async (c) => {
    await db.read();
    const { identifier } = c.req.param();
    const student = db.data.studentProfiles.find((student) => {
        const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
        return fullName === identifier.toLowerCase();
    });

    if (!student) {
        return c.json({
            message: "Student not found",
            status: "error"
        }, 404);
    }

    return c.json({
        student
    });
});


export default app;
