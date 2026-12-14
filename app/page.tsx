import TaskManager from "@/components/TaskManager";

/**
 * HomePage is a Next.js Server Component rendered for "/".
 * Static header markup stays on the server while TaskManager handles
 * interactive browser state on the client.
 */
export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="container">
        <header className="page-header">
          <span className="badge">Next.js App Router</span>
          <h1>Task Manager</h1>
          <p className="subtitle">
            Organize your tasks, track completion, and practice Server vs.
            Client Components.
          </p>
        </header>

        <TaskManager />
      </div>
    </main>
  );
}
