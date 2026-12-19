import { readFile } from "node:fs/promises";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

const ssl = process.env.DATABASE_SSL === "true"
  ? {
      rejectUnauthorized: true,
      ...(process.env.DATABASE_SSL_CA
        ? { ca: process.env.DATABASE_SSL_CA.replace(/\\n/g, "\n") }
        : {})
    }
  : undefined;

const pool = new Pool({ connectionString, ssl, max: 1, connectionTimeoutMillis: 10000 });

try {
  const migration = await readFile(
    new URL("../database/migrations/001_reservations.sql", import.meta.url),
    "utf8"
  );
  await pool.query(migration);
  console.log("Reservation database schema is ready.");
} catch (error) {
  console.error("Reservation migration failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
