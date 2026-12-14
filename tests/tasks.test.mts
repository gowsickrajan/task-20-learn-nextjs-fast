import test from "node:test";
import assert from "node:assert/strict";
import {
  addTask,
  deleteTask,
  getTaskCounts,
  toggleTaskCompletion,
  validateTaskTitle,
  type Task,
} from "../lib/tasks.ts";

test("adds a valid task and trims extra whitespace", () => {
  const initial: Task[] = [];
  const result = addTask(initial, "  Learn Next.js App Router  ", "task-1");

  assert.equal(result.error, null);
  assert.equal(result.tasks.length, 1);
  assert.equal(result.tasks[0].id, "task-1");
  assert.equal(result.tasks[0].title, "Learn Next.js App Router");
  assert.equal(result.tasks[0].completed, false);
});

test("rejects empty and whitespace-only task submissions", () => {
  const initial: Task[] = [];

  for (const blank of ["", "   ", "\t\n"]) {
    const validation = validateTaskTitle(blank);
    assert.equal(validation.valid, false);

    const result = addTask(initial, blank);
    assert.equal(result.tasks.length, 0);
    assert.equal(result.error, "Please enter a task before submitting.");
  }
});

test("rejects overly long task titles above 120 characters", () => {
  const longTitle = "a".repeat(121);
  const result = addTask([], longTitle);

  assert.equal(result.tasks.length, 0);
  assert.match(result.error ?? "", /120 characters or fewer/);
});

test("toggles a task between incomplete and completed", () => {
  const { tasks: afterAdd } = addTask([], "Read Server Components docs", "t1");
  const afterComplete = toggleTaskCompletion(afterAdd, "t1");
  assert.equal(afterComplete[0].completed, true);

  const afterUndo = toggleTaskCompletion(afterComplete, "t1");
  assert.equal(afterUndo[0].completed, false);
});

test("deletes a specific task without affecting other tasks", () => {
  let tasks: Task[] = [];
  tasks = addTask(tasks, "First task", "t1").tasks;
  tasks = addTask(tasks, "Second task", "t2").tasks;

  const afterDelete = deleteTask(tasks, "t1");
  assert.equal(afterDelete.length, 1);
  assert.equal(afterDelete[0].id, "t2");
});

test("calculates accurate total, completed, and remaining counts", () => {
  let tasks: Task[] = [];
  tasks = addTask(tasks, "Task A", "a").tasks;
  tasks = addTask(tasks, "Task B", "b").tasks;
  tasks = addTask(tasks, "Task C", "c").tasks;
  tasks = toggleTaskCompletion(tasks, "b");
  tasks = toggleTaskCompletion(tasks, "c");

  assert.deepEqual(getTaskCounts(tasks), {
    total: 3,
    completed: 2,
    remaining: 1,
  });

  const emptyCounts = getTaskCounts([]);
  assert.deepEqual(emptyCounts, { total: 0, completed: 0, remaining: 0 });
});
