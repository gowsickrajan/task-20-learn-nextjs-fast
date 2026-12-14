import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task Manager | Task 20 - Next.js",
  description:
    "A beginner-friendly Next.js App Router Task Manager built to learn Server vs. Client Components.",
};

/**
 * RootLayout is a Next.js Server Component by default.
 * It wraps every route in the App Router with shared HTML structure and global CSS.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
