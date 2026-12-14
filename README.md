A responsive Next.js App Router Task Manager built with TypeScript that lets users add, validate, complete, and delete tasks while displaying live total, completed, and remaining task counts.

# Task 20 – Learn a New Framework Fast (Next.js)

## 1. Project Overview

This project (`task-20-learn-nextjs-fast`) was built to learn **Next.js (App Router + TypeScript)** from the perspective of a developer who already knows Python, FastAPI, JavaScript, and React + Vite. Rather than adding backend complexity, databases, or authentication, the app focuses on Next.js fundamentals:

- File-based routing (`app/layout.tsx`, `app/page.tsx`)
- Default **Server Components** (`app/layout.tsx`, `app/page.tsx`) vs. interactive **Client Components** (`"use client"` in `components/TaskManager.tsx` and `components/TaskItem.tsx`)
- Clean separation of pure TypeScript domain helpers (`lib/tasks.ts`) from React UI
- Browser `localStorage` persistence synced safely inside `useEffect` after hydration

---

## 2. Features

1. Add a new task with automatic whitespace trimming.
2. Prevent empty or whitespace-only task submissions (and cap titles at 120 characters) with clear inline validation messages.
3. Display all tasks with a friendly empty-state message when no tasks exist.
4. Mark tasks as completed / incomplete with accessible checkboxes and visual strikethrough styling.
5. Delete individual tasks cleanly.
6. Display live **Total Tasks**, **Completed**, and **Remaining** counts.
7. Persist tasks across page refreshes in browser `localStorage`.
8. Responsive layout for desktop (`680px` centered card) and mobile (`<= 600px` stacked form and single-column stats).

---

## 3. Technology Stack

- **Framework:** Next.js `15.5.29` (App Router)
- **UI Library:** React `19`
- **Language:** TypeScript `5` (strict mode)
- **Styling:** Custom responsive CSS (`app/globals.css`) — zero CSS framework bloat
- **Testing:** Node.js `v24.11.1` built-in test runner (`node --test`) + `tsc --noEmit` + `next build`

---

## 4. Project Structure

```text
Task 20/
├── app/
│   ├── globals.css          # Responsive layout and component styles
│   ├── layout.tsx           # Root Server Component layout & HTML metadata
│   └── page.tsx             # Home route ("/") Server Component
├── components/
│   ├── TaskItem.tsx         # Reusable Client Component for one task row
│   └── TaskManager.tsx      # Client Component managing state, events, and localStorage
├── lib/
│   └── tasks.ts             # Pure TypeScript validation, CRUD helpers, and counts
├── tests/
│   └── tasks.test.mts       # Automated unit tests for task logic
├── package.json             # Dependencies and npm scripts
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── .gitignore               # Ignores node_modules/, .next/, out/, .env*
├── README.md                # Project documentation
├── LEARNING_LOG.md          # Concepts learned + official docs verification guide
└── TEST_REPORT.md           # Executed test outputs and pending browser checks
```

---

## 5. Installation Instructions (Windows PowerShell)

1. Verify Node.js and npm (`Node.js v24.11.1` and `npm 11.6.2` verified):
   ```powershell
   node --version
   npm --version
   ```
2. Navigate to the project folder and install dependencies:
   ```powershell
   cd "E:\ai\Task 20"
   npm install
   ```

---

## 6. Commands to Run the Application (Windows PowerShell)

### Start Development Server
```powershell
cd "E:\ai\Task 20"
npm run dev
```
Open `http://localhost:3000` in your browser.

### Build & Run Production Server
```powershell
cd "E:\ai\Task 20"
npm run build
npm run start
```

---

## 7. How to Test the Application

### Run Automated Tests & Typecheck
```powershell
cd "E:\ai\Task 20"
npm test
npm run typecheck
npm run build
```

Actual verified results (see [`TEST_REPORT.md`](TEST_REPORT.md)):
- **`npm test`:** `6 passed, 0 failed` (`lib/tasks.ts` validation, empty check, length cap, toggle, delete, counts).
- **`npm run typecheck`:** `0` TypeScript errors.
- **`npm run build`:** Compiled cleanly (`next build`, `4/4` static pages, `104 kB` First Load JS).
- **Dev server SSR check:** Verified HTTP `200` on `next dev` returning expected Task Manager markup.

### Manual Browser Checklist (After Starting `npm run dev`)
1. Submit a blank task -> confirm error alert appears and counts stay `0`.
2. Add two tasks -> confirm `Total Tasks` increases and both display.
3. Check one task as completed -> confirm `Completed` increments and title shows strikethrough.
4. Refresh the page (`F5`) -> confirm tasks and completion state persist.
5. Delete tasks -> confirm counts decrement and empty state message reappears.
6. Open DevTools (`F12`) and toggle mobile viewport (`375px` width) -> confirm clean responsive stacking with no horizontal scrollbar.

---

## 8. Screenshots

### Next.js Development Server Startup & Route Compilation (`npm run dev`)

![Next.js Development Server Output](screenshots/task20-dev-server.jpg)

VS Code terminal running `npm run dev` inside `E:\ai\Task 20`, showing `Next.js 15.5.29` ready on `http://localhost:3000` (`Network: http://10.102.1.95:3000`), compiling `/`, and returning `GET / 200`.

### Task Manager Running in Browser

![Task Manager Desktop UI](screenshots/task20-ui-desktop.png)

Task Manager running in the browser (`Task Manager | Task 20...`), showing an added task (`taks`) with live summary counts (`Total Tasks: 1`, `Completed: 0`, `Remaining: 1`) and the `Delete` button.

---

## 9. What I Learned & AI Usage Disclosure

- **What I learned:** Next.js App Router separates Server Components (default, zero client bundle for static shell) from Client Components (`"use client"` for hooks, event handlers, and `localStorage`), uses file-system routing (`app/page.tsx`), and requires `useEffect` when syncing browser-only storage to avoid hydration mismatches. See [`LEARNING_LOG.md`](LEARNING_LOG.md) for the full breakdown and official `https://nextjs.org/docs` links to verify personally.
- **AI usage disclosure:** AI assisted with scaffolding the Next.js App Router structure, explaining React+Vite vs. Next.js concepts, writing unit tests, and drafting documentation. All automated unit tests, TypeScript checks, production build, and dev server HTTP checks were executed directly on this machine, while live Chrome UI tests and official `nextjs.org/docs` reading confirmations remain marked for manual verification.
