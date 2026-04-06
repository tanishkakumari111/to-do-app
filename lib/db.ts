import { neon } from "@neondatabase/serverless";

let schemaReady: Promise<void> | null = null;

export const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

function getSql() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not set.");
  }

  return neon(connectionString);
}

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS todos (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          title TEXT NOT NULL,
          done BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
    })();
  }

  return schemaReady;
}

export type Todo = {
  id: string;
  title: string;
  done: boolean;
  created_at: string;
};

export async function getTodos() {
  await ensureSchema();
  const sql = getSql();

  const rows = await sql`
    SELECT id, title, done, created_at
    FROM todos
    ORDER BY created_at DESC;
  `;

  return rows as Todo[];
}

export async function createTodo(title: string) {
  await ensureSchema();
  const sql = getSql();

  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error("Todo title cannot be empty.");
  }

  await sql`
    INSERT INTO todos (title)
    VALUES (${cleanTitle});
  `;
}

export async function toggleTodo(id: string, done: boolean) {
  await ensureSchema();
  const sql = getSql();

  await sql`
    UPDATE todos
    SET done = ${done}
    WHERE id = ${id};
  `;
}

export async function deleteTodo(id: string) {
  await ensureSchema();
  const sql = getSql();

  await sql`
    DELETE FROM todos
    WHERE id = ${id};
  `;
}
