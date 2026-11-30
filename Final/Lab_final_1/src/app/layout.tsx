import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Courses: 3",
  description: "Course Manager App built with React and Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
