"use client";

import { useEffect, useState, type FormEvent } from "react";
import TaskItem from "@/components/TaskItem";
import {
  addTask,
  deleteTask,
  getTaskCounts,
  toggleTaskCompletion,
  type Task,
} from "@/lib/tasks";

const STORAGE_KEY = "task20-nextjs-tasks";

/**
 * Interactive Client Component managing task state, validation,
 * event handlers, and browser-only localStorage persistence.
 */
export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [titleInput, setTitleInput] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  // Load saved tasks only in the browser after hydration to prevent SSR mismatch.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch {
      setTasks([]);
    } finally {
      setHasLoadedStorage(true);
    }
  }, []);

  // Persist task updates back to localStorage once initial load completes.
  useEffect(() => {
    if (!hasLoadedStorage) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [tasks, hasLoadedStorage]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = addTask(tasks, titleInput);
    if (result.error) {
      setErrorMessage(result.error);
      return;
    }
    setTasks(result.tasks);
    setTitleInput("");
    setErrorMessage(null);
  }

  function handleToggle(taskId: string) {
    setTasks((prevTasks) => toggleTaskCompletion(prevTasks, taskId));
  }

  function handleDelete(taskId: string) {
    setTasks((prevTasks) => deleteTask(prevTasks, taskId));
  }

  const counts = getTaskCounts(tasks);

  return (
    <section aria-label="Task Manager Workspace">
      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="new-task-input" className="sr-only">
          New task title
        </label>
        <input
          id="new-task-input"
          type="text"
          className="task-input"
          placeholder="Enter a new task..."
          value={titleInput}
          onChange={(event) => {
            setTitleInput(event.target.value);
            if (errorMessage) {
              setErrorMessage(null);
            }
          }}
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </form>

      {errorMessage && (
        <p className="error-banner" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="stats-grid" aria-label="Task summary">
        <div className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value" data-testid="total-count">
            {counts.total}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Completed</span>
          <span
            className="stat-value stat-value--completed"
            data-testid="completed-count"
          >
            {counts.completed}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Remaining</span>
          <span className="stat-value" data-testid="remaining-count">
            {counts.remaining}
          </span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          No tasks yet. Add your first task above to get started.
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
