# Test Report (`TEST_REPORT.md`)

**Project:** `task-20-learn-nextjs-fast` (`E:\ai\Task 20`)  
**Runtime Tested:** `Node.js v24.11.1`, `npm 11.6.2`, `Next.js 15.5.29`

---

## 1. Automated & Server Verification Executed

| Test Case / Check | Command Executed | Expected Result | Actual Observed Result | Status |
|---|---|---|---|---|
| **1. Add valid task** (`lib/tasks.ts`) | `npm test` (`node --test tests/tasks.test.mts`) | Trims whitespace, adds task with `completed: false`, returns `error: null` | `adds a valid task and trims extra whitespace (2.3486ms)` | **PASS** |
| **2. Empty / whitespace task submission** | `npm test` (`node --test tests/tasks.test.mts`) | Rejects `""`, `"   "`, `"\t\n"` with `"Please enter a task before submitting."` | `rejects empty and whitespace-only task submissions (0.1517ms)` | **PASS** |
| **3. Over-limit title (>120 chars)** | `npm test` (`node --test tests/tasks.test.mts`) | Rejects 121-char input cleanly | `rejects overly long task titles above 120 characters (0.2658ms)` | **PASS** |
| **4. Complete / uncomplete task** | `npm test` (`node --test tests/tasks.test.mts`) | Toggles `completed` between `false` and `true` | `toggles a task between incomplete and completed (0.2344ms)` | **PASS** |
| **5. Delete task** | `npm test` (`node --test tests/tasks.test.mts`) | Deletes targeted task while preserving other tasks | `deletes a specific task without affecting other tasks (0.5409ms)` | **PASS** |
| **6. Task counts (`total`, `completed`, `remaining`)** | `npm test` (`node --test tests/tasks.test.mts`) | Accurate counts for 3 tasks (`2` done -> `{total: 3, completed: 2, remaining: 1}`) and empty list (`{0, 0, 0}`) | `calculates accurate total, completed, and remaining counts (1.1453ms)` | **PASS** |
| **7. Next.js production build** | `npm run build` | Compiles app, checks types/lint, prerenders `/` and `/_not-found` | `Compiled successfully in 5.8s`, `Generating static pages (4/4)`, Route `/` `1.46 kB` (`104 kB` First Load JS), exit `0` | **PASS** |
| **8. TypeScript type check** | `npm run typecheck` (`tsc --noEmit`) | Zero type errors across `app/`, `components/`, `lib/`, and `tests/` | Completed with exit code `0` and zero errors | **PASS** |
| **9. Next.js dev server SSR response** | Started `next dev --hostname 127.0.0.1 --port 3021` and fetched `http://127.0.0.1:3021` | HTTP `200` containing `Task Manager`, `Add Task`, stats labels, and empty state message | `HTTP_STATUS=200`, `HAS_TITLE=true`, `HAS_ADD_BTN=true`, `HAS_EMPTY_MSG=true`, `HAS_STATS=true` | **PASS** |

---

## 2. Live Interactive Browser Checks (Manual Student Verification Required)

> [!NOTE]
> Automated Chrome DevTools testing (`http://localhost:3020`) could **not** run in this session because Chrome remote debugging (`DevToolsActivePort`) was unavailable on the machine. Interactive browser results are therefore **not fabricated** and remain **pending manual testing by you** in Chrome/Edge.

| Interactive Check | Steps to Test in Browser (`npm run dev` -> `http://localhost:3000`) | Status |
|---|---|---|
| **UI empty submit banner** | Click **Add Task** with blank input and confirm `"Please enter a task before submitting."` renders | **Pending manual browser test** |
| **UI add, complete, delete & counts** | Add 2 tasks, mark 1 completed (line-through styling), delete both, verify counts update `0 -> 1 -> 2` and empty state returns | **Pending manual browser test** |
| **Browser page refresh (`F5`)** | Add a task, toggle it complete, press `F5`, and confirm `localStorage` keeps the tasks and completion state after reload | **Pending manual browser test** |
| **Small screen (`375px` mobile)** | Open Browser DevTools (`F12` -> Device Toolbar -> `375px` width) and confirm the form stacks vertically, stats stack in 1 column, and zero horizontal scrolling occurs | **Pending manual browser test** |

---

## 3. Issues Found and Fixed During Development

1. **Test file module warning:** Running `node --test tests/tasks.test.ts` warned about typeless ESM syntax on the test file. Renaming the test file to `tests/tasks.test.mts` removed the warning on the test file itself *(Note: Node still logs one `MODULE_TYPELESS_PACKAGE_JSON` notice when loading `lib/tasks.ts` via Node 24's built-in TypeScript stripping because `"type": "module"` is not set in `package.json`, while all 6 tests pass with exit code `0`)*.
2. **Sandbox loopback restriction during dev probe:** Inside the network-isolated terminal sandbox, Node's `fetch('http://127.0.0.1:3021')` failed with `TypeError: fetch failed` even after `next dev` printed `Ready in 2.9s`. Running the same dev server probe outside the sandbox succeeded with `HTTP_STATUS=200`.
3. **Browser automation blocked:** Chrome DevTools MCP could not attach (`DevToolsActivePort` missing), so live browser DOM interaction and mobile viewport checks are documented honestly as pending manual steps rather than claimed as automated passes.
