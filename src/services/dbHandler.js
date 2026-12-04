import db from "../db/db.js";
await db.read();
const students = db.data.students;
export default students