export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface TaskCounts {
  total: number;
  completed: number;
  remaining: number;
}

export type TitleValidationResult =
  | { valid: true; title: string }
  | { valid: false; error: string };

const MAX_TITLE_LENGTH = 120;

/**
 * Validate and normalize a user-entered task title.
 */
export function validateTaskTitle(rawTitle: string): TitleValidationResult {
  const cleaned = rawTitle.trim();
  if (!cleaned) {
    return {
      valid: false,
      error: "Please enter a task before submitting.",
    };
  }
  if (cleaned.length > MAX_TITLE_LENGTH) {
    return {
      valid: false,
      error: `Task title must be ${MAX_TITLE_LENGTH} characters or fewer.`,
    };
  }
  return { valid: true, title: cleaned };
}

/**
 * Add a new validated task to the task list.
 */
export function addTask(
  tasks: Task[],
  rawTitle: string,
  customId?: string
): { tasks: Task[]; error: string | null } {
  const validation = validateTaskTitle(rawTitle);
  if (!validation.valid) {
    return { tasks, error: validation.error };
  }

  const id =
    customId ??
    (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

  const newTask: Task = {
    id,
    title: validation.title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  return {
    tasks: [newTask, ...tasks],
    error: null,
  };
}

/**
 * Toggle the completed status of a task by id.
 */
export function toggleTaskCompletion(tasks: Task[], taskId: string): Task[] {
  return tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
}

/**
 * Remove a task from the list by id.
 */
export function deleteTask(tasks: Task[], taskId: string): Task[] {
  return tasks.filter((task) => task.id !== taskId);
}

/**
 * Compute total, completed, and remaining task counts.
 */
export function getTaskCounts(tasks: Task[]): TaskCounts {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  return {
    total,
    completed,
    remaining: total - completed,
  };
}
