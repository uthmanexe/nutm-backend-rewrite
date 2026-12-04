
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSONFilePreset } from "lowdb/node";

export async function initializeDatabase() {
  console.log("Initializing database...");

  const students = await fetchStudentProfiles();

  db.data.studentProfiles = students;

  await db.write();

  console.log(`Loaded ${students.length} student profiles.`);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const defaultData = {
  studentProfiles: [],
};

const db = await JSONFilePreset(
  path.join(__dirname, "../../db.json"),
  defaultData
);
export default db
