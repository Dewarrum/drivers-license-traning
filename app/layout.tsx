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
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable}`}>
        <div className="app-container">{children}</div>
      </body>
    </html>
  );
}
