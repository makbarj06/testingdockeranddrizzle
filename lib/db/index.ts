import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Connection string untuk database PostgreSQL
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/mydrizzleapp";

// Buat client PostgreSQL
const client = postgres(connectionString, {
  // Set max connections for Docker environment
  max: 20,
});

// Buat instance Drizzle ORM
export const db = drizzle(client, { schema });

// Export type untuk TypeScript
export type DatabaseType = typeof db;
