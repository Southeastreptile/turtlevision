"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/monitor", label: "Live Monitor" },
  { href: "/contact", label: "Get Involved" },
  { href: "https://github.com/lynnaloo/turtle-ai", label: "GitHub", external: true },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav
      className="border-b px-6 py-4 flex items-center justify-between"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <Link href="/" className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity">
        <span className="text-2xl">🐢</span>
        <span style={{ color: "var(--primary-light)" }}>TurtleVision</span>
      </Link>

      <div className="flex items-center gap-6 text-sm">
        {links.map(({ href, label, external }) => {
          const isActive = !external && pathname === href;
          return external ? (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              style={{ color: "var(--muted)" }}
            >
              {label} ↗
            </a>
          ) : (
            <Link
              key={href}
              href={href}
              className="hover:opacity-80 transition-opacity"
              style={{ color: isActive ? "var(--primary-light)" : "var(--muted)" }}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
