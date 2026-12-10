import { config as loadEnv } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Load .env.local first (this project's convention), fall back to .env
loadEnv({ path: ".env.local" });
loadEnv();

const connectionString =
  process.env.DATABASE_URL ||
  process.env.SUPABASE_DATABASE_URL ||
  process.env.SQL_DATABASE_URL ||
  "";

const dbCredentials = connectionString
  ? {
      url: connectionString,
      ssl: connectionString.includes("supabase") ? { rejectUnauthorized: false } : false,
    }
  : {
      host: process.env.SQL_HOST || "localhost",
      port: 5432,
      user: process.env.SQL_ADMIN_USER || process.env.SQL_USER || "postgres",
      password: process.env.SQL_ADMIN_PASSWORD || process.env.SQL_PASSWORD || "postgres",
      database: process.env.SQL_DB_NAME || "postgres",
      ssl: false,
    };

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["public"],
  dbCredentials,
  verbose: true,
});
