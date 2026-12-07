
import { Hono } from "hono";
import db from "./db/db.js";
import { cors } from "hono/cors";

const app = new Hono();

app.use("*", cors({
  origin: [
    "https://nutm-attendance.vercel.app"],
  allowMethods: ["GET"],
  allowHeaders: ["Content-Type", "Authorization"]
}))


app.get("/", (c) => {
  return c.json({
    message: "NUTM Attendance API",
    status: "running"
  });
});

app.get("/attendance/students", async (c) => {
  await db.read();
  const students = db.data.studentProfiles
  console.log(db.data.studentProfiles.length)
  return c.json({
    total: students.length,
    lastUpdated: students[0]["lastUpdated"],
    students: students
  });
});

app.get("/health", (c) => {
  console.log("Visit made")
  return c.json({ "Backend": "Up and running" })
})


app.get("/:identifier", async (c) => {
  await db.read();
  const { identifier } = c.req.param();
  const student = db.data.studentProfiles.find((student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    return fullName.toLowerCase().includes(identifier.toLowerCase());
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
