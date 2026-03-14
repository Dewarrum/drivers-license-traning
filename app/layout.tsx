import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

const headingFont = Outfit({
  subsets: ["latin"],
  variable: "--font-heading"
});

export const metadata: Metadata = {
  title: "Road Ready | Mock Exam Prep",
  description: "Start your immersive visually-driven driver's license exam preparation."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bodyFont.variable} ${headingFont.variable} min-h-screen bg-[#f5f6f8] text-slate-900 antialiased [font-family:var(--font-body),sans-serif]`}
      >
        <div className="flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
