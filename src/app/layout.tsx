import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetainIQ — Employee Retention & Training Platform",
  description: "B2B SaaS dashboard for workforce retention, onboarding, and cross-training management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
