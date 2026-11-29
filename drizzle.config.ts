import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// drizzle-kit doesn't load Next.js env files by itself — read the same files the app uses,
// without overriding variables already set in the shell (CI / production tooling wins).
config({ path: ".env.local" });
config({ path: ".env" });

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: { url: (process.env.DIRECT_URL || process.env.DATABASE_URL)! },
});
