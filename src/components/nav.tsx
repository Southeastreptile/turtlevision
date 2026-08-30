"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/monitor", label: "Live Monitor" },
  { href: "/staff", label: "Staff" },
  { href: "https://www.southeastreptile.org/open-source", label: "Get Involved", external: true },
  { href: "https://github.com/Southeastreptile/turtle-ai", label: "GitHub", external: true },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav
      className="px-6 py-4 flex items-center justify-between border-b"
      style={{ background: "#fff", borderColor: "var(--border)" }}
    >
      {/* Logo / wordmark */}
      <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
        <span className="text-xl">🐢</span>
        <div className="flex flex-col leading-none">
          <span
            className="text-xl font-semibold tracking-tight"
            style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
          >
            TurtleVision
          </span>
          <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            by SERC
          </span>
        </div>
      </Link>

      {/* Links */}
      <div className="flex items-center gap-6 text-sm" style={{ fontFamily: "var(--sans)" }}>
        {links.map(({ href, label, external }) => {
          const isActive = !external && pathname === href;
          return external ? (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity hidden sm:inline"
              style={{ color: "var(--muted)" }}
            >
              {label} ↗
            </a>
          ) : (
            <Link
              key={href}
              href={href}
              className="hover:opacity-70 transition-opacity"
              style={{
                color: isActive ? "var(--primary)" : "var(--muted)",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {label}
            </Link>
          );
        })}

        <a
          href="https://www.southeastreptile.org"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-1.5 rounded text-sm font-medium hover:opacity-80 transition-opacity hidden sm:inline-block"
          style={{ background: "var(--dark-btn)", color: "#fff" }}
        >
          SERC ↗
        </a>
      </div>
    </nav>
  );
}
