import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Portal",
  description: "Simple Employee Portal with Supabase Auth",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-3xl px-6 py-10">
          {children}
        </div>
      </body>
    </html>
  );
}
