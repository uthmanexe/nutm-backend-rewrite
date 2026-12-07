import app from "./app.js";
import { serve } from "@hono/node-server";
import cron from "node-cron";
import fetchData from "./db/index.js";
import initializeDatabase from "./db/index.js"

const PORT = Number(process.env.PORT) || 8787;

serve({
  fetch: app.fetch,
  port: PORT,
}, async (info) => {
  await initializeDatabase()
  console.log(`Server is up and running on http://localhost:${info.port}`);
});

cron.schedule("0 */12 * * *", async () => {
  try {
    console.log("Running scheduled attendance sync...");
    await fetchData();
    console.log("Scheduled attendance sync completed.");
  } catch (error) {
    console.error("Scheduled attendance sync failed:", error);
  }
}, {
  timezone: "Africa/Lagos"
});

