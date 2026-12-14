# Learning Log – Next.js (`LEARNING_LOG.md`)

This log documents what AI taught me while building the **Task Manager** in Next.js (`task-20-learn-nextjs-fast`), how Next.js differs from React + Vite, and what I must personally verify in the official Next.js documentation.

---

## 1. What AI Taught Me Well

### What Next.js Is (vs. React + Vite)
- With **React + Vite**, Vite bundles a client-side Single Page Application (SPA): the browser downloads an almost empty `index.html` and JavaScript builds the UI on the client, using extra libraries like `react-router-dom` for routing.
- With **Next.js**, you get a full React framework with built-in **file-system routing (App Router)**, **server rendering (SSR / static prerendering)**, TypeScript support, and production optimization (`next build`) out of the box.

### Next.js Project Structure
- `app/layout.tsx`: Required root layout wrapping all pages with `<html>`, `<body>`, global CSS, and page `metadata`.
- `app/page.tsx`: Maps directly to the `/` URL route.
- `app/globals.css`: Shared stylesheet imported once in `app/layout.tsx`.
- `components/`: Reusable UI building blocks (`TaskManager.tsx` and `TaskItem.tsx`).
- `lib/tasks.ts`: Framework-agnostic pure TypeScript helpers (`validateTaskTitle`, `addTask`, `toggleTaskCompletion`, `deleteTask`, `getTaskCounts`) so state logic can be tested cleanly outside React/DOM.
- `next.config.ts` & `tsconfig.json`: Next.js and TypeScript configuration (including `@/*` path alias).

### App Router Basics
- Folders inside `app/` define URL segments automatically, and special filenames (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`) control page UI and wrappers without manually configuring router arrays.

### Server and Client Components (`"use client"`)
- In the App Router, **all components are Server Components by default** (`app/layout.tsx` and `app/page.tsx`). Server Components do not ship their component JavaScript to the browser, cannot use React hooks (`useState`, `useEffect`) or browser APIs (`window`, `localStorage`), and are ideal for static shell markup or server data fetching.
- Whenever a component needs browser interactivity—such as form `onSubmit`, button `onClick`, checkbox `onChange`, React hooks (`useState`, `useEffect`), or `window.localStorage`—you add `"use client";` as the **very first line** of the file (`components/TaskManager.tsx` and `components/TaskItem.tsx`).
- Standard Next.js composition keeps `app/page.tsx` on the server and imports the interactive Client Component `<TaskManager />` inside it.

### State, Event Handling & Hydration Safety
- In [`components/TaskManager.tsx`](components/TaskManager.tsx), `handleSubmit` calls `event.preventDefault()` so submitting the form does not reload the page, validates input via `addTask()`, clears the input field, and sets an inline `role="alert"` error message if blank.
- **Important Next.js hydration rule:** Reading `window.localStorage` directly inside `useState(...)` breaks Server-Side Rendering (because `window` does not exist on the server and server HTML would not match client HTML). Loading saved tasks inside `useEffect()` after initial mount prevents SSR/hydration mismatches.

### Running the Development Server & Production Build
- `npm run dev` starts the Next.js development server (`http://localhost:3000`).
- `npm run build` runs Next.js compilation, linting/type checks, and static prerendering (`next build`).

---

## 2. What to Check in Official Documentation (`https://nextjs.org/docs`)

> [!IMPORTANT]
> Below are the exact questions, AI explanations, and official `https://nextjs.org/docs` URLs. Do **not** skip opening these links yourself—after reading each page, update the *"Personal Verification Status"* note with what you confirmed firsthand.

### Check 1: App Router vs. React SPA & Installation
- **Question I asked AI:** *"How is a Next.js App Router project structured compared to React + Vite, and what files are required?"*
- **What AI explained:** App Router uses `app/layout.tsx` (root shell with `<html>` and `<body>`) and `app/page.tsx` for `/`, replacing Vite's `index.html` + `src/main.tsx`.
- **Official documentation to check:**
  - https://nextjs.org/docs/app/getting-started/installation
  - https://nextjs.org/docs/app/getting-started/project-structure
- **What I must personally verify:** Confirm on `nextjs.org/docs` that `app/layout.tsx` is mandatory in App Router, check all reserved App Router filenames (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`), and confirm `.next/` is build output ignored by Git.
- **Personal Verification Status:** *Pending manual read by student (`open links above and record any notes`).*

### Check 2: Server vs. Client Components and `"use client"`
- **Question I asked AI:** *"When do I need `"use client"`, and can a Server Component (`app/page.tsx`) render a Client Component (`TaskManager`)?"*
- **What AI explained:** Components are Server Components by default; place `"use client"` at the top of files using hooks (`useState`, `useEffect`), event handlers (`onClick`, `onSubmit`), or browser APIs (`localStorage`). Server Components can import Client Components, and any module imported by a Client Component becomes part of the client bundle.
- **Official documentation to check:**
  - https://nextjs.org/docs/app/getting-started/server-and-client-components
  - https://nextjs.org/docs/app/api-reference/directives/use-client
- **What I must personally verify:** Confirm on `nextjs.org/docs` where `"use client"` must be placed (above imports), verify prop serialization rules between Server and Client Components, and verify composition rules (e.g. passing Server Components as `children` instead of importing them directly inside Client Components).
- **Personal Verification Status:** *Pending manual read by student (`open links above and record any notes`).*

### Check 3: Avoiding Hydration Mismatches with Browser Storage (`localStorage`)
- **Question I asked AI:** *"Why shouldn't I read `localStorage` directly inside `useState(JSON.parse(localStorage.getItem(...)))` in a Next.js Client Component?"*
- **What AI explained:** Client Components still get pre-rendered into initial HTML on the server in Next.js, where `window.localStorage` does not exist. Initializing `useState` to `[]` and reading `localStorage` inside `useEffect` keeps server HTML and initial client HTML identical.
- **Official documentation to check:**
  - https://nextjs.org/docs
  - https://nextjs.org/docs/messages/react-hydration-error
- **What I must personally verify:** Search `hydration error` on `https://nextjs.org/docs` to verify the official explanation of SSR/client HTML mismatch causes (`window`, `localStorage`, timestamps) and why `useEffect` resolves it.
- **Personal Verification Status:** *Pending manual read by student (`open link above and record any notes`).*
