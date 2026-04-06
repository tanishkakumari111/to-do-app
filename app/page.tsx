import { addTodoAction, deleteTodoAction, toggleTodoAction } from "./actions";
import { getTodos, hasDatabaseUrl } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  if (!hasDatabaseUrl) {
    return (
      <main className="shell">
        <section className="hero">
          <p className="eyebrow">Neon + Vercel</p>
          <h1>Connect your Neon database.</h1>
          <p className="lede">
            Add a `DATABASE_URL` environment variable and this app will create its `todos` table
            automatically on first load.
          </p>
        </section>

        <section className="board">
          <div className="empty">
            <h2>Configuration needed</h2>
            <p>
              Set `DATABASE_URL` in `.env.local` for local development and in Vercel project
              settings for deployment.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const todos = await getTodos();
  const completedCount = todos.filter((todo) => todo.done).length;

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Neon + Vercel</p>
        <h1>To-Do App keeps the next task obvious.</h1>
        <p className="lede">
          A fast to-do app backed by Neon Postgres, built for server-rendered forms and one-click
          Vercel deployment.
        </p>
      </section>

      <section className="board">
        <div className="stats">
          <article className="stat-card">
            <span>Total tasks</span>
            <strong>{todos.length}</strong>
          </article>
          <article className="stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </article>
          <article className="stat-card">
            <span>Open</span>
            <strong>{todos.length - completedCount}</strong>
          </article>
        </div>

        <form action={addTodoAction} className="composer">
          <label htmlFor="title" className="sr-only">
            Task title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ship the polished to-do app"
            maxLength={120}
            required
          />
          <button type="submit">Add task</button>
        </form>

        <div className="list-wrap">
          {todos.length === 0 ? (
            <div className="empty">
              <h2>No tasks yet</h2>
              <p>Add your first item and it will be stored in Neon instantly.</p>
            </div>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} className={todo.done ? "todo todo-done" : "todo"}>
                  <div>
                    <p>{todo.title}</p>
                    <span>{todo.done ? "Completed" : "In progress"}</span>
                  </div>

                  <div className="actions">
                    <form action={toggleTodoAction}>
                      <input type="hidden" name="id" value={todo.id} />
                      <input type="hidden" name="nextDone" value={String(!todo.done)} />
                      <button type="submit" className="ghost">
                        {todo.done ? "Mark open" : "Complete"}
                      </button>
                    </form>

                    <form action={deleteTodoAction}>
                      <input type="hidden" name="id" value={todo.id} />
                      <button type="submit" className="danger">
                        Delete
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
