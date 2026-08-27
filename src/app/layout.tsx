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
        <footer
          className="border-t py-10 px-6"
          style={{ borderColor: "var(--border)", background: "var(--surface)", fontFamily: "var(--sans)" }}
        >
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex flex-col gap-1">
              <a
                href="https://www.southeastreptile.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <span className="text-lg">🐢</span>
                <span
                  className="text-base font-semibold"
                  style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
                >
                  Southeastern Reptile Conservation
                </span>
              </a>
              <p className="text-xs pl-7" style={{ color: "var(--muted)" }}>
                501(c)(3) nonprofit · Hampton Roads, Virginia
              </p>
            </div>

            {/* Links */}
            <div className="flex items-center gap-5 text-xs" style={{ color: "var(--muted)" }}>
              <a href="https://github.com/lynnaloo/turtle-ai" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">GitHub</a>
              <a href="https://www.instagram.com/purringturtle" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">Instagram</a>
              <a
                href="https://www.southeastreptile.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:opacity-70 transition-opacity"
                style={{ color: "var(--foreground)" }}
              >
                southeastreptile.org ↗
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
