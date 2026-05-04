import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TurtleVision — AI-Powered Turtle Rehabilitation Monitoring",
  description:
    "Open-source AI monitoring system for wildlife rehabilitation centers. Detect turtle distress automatically using local LLMs and RTSP camera feeds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ background: "var(--background)", color: "var(--foreground)" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t mt-24 py-8 text-center text-sm" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          <p>
            turtle-ai is an open-source project under the{" "}
            <a
              href="https://github.com/Southeastreptile"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
              style={{ color: "var(--primary-light)" }}
            >
              SERC Software Foundation
            </a>
            .
          </p>
        </footer>
      </body>
    </html>
  );
}
