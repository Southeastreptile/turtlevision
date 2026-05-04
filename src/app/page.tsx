import Link from "next/link";

const features = [
  {
    icon: "📷",
    title: "RTSP Camera Integration",
    description:
      "Connect any RTSP-enabled IP camera. Supports multiple cameras per installation.",
  },
  {
    icon: "🧠",
    title: "Local AI Analysis",
    description:
      "Runs entirely on your hardware using Ollama. No images leave your facility — ever.",
  },
  {
    icon: "📱",
    title: "Instant Distress Alerts",
    description:
      "Twilio SMS and WhatsApp notifications the moment a turtle shows signs of distress.",
  },
  {
    icon: "🔌",
    title: "Open API",
    description:
      "On-demand scan endpoint so dashboards, agents, and other tools can query status any time.",
  },
];

const indicators = [
  "Carapace-up positioning (flipped over)",
  "Entrapment",
  "Unusual inactivity",
  "Aggressive interactions",
  "Eggs present",
];

const steps = [
  { n: "01", title: "Set up cameras", body: "Point any RTSP camera at your turtle habitats." },
  { n: "02", title: "Pull the model", body: "Install Ollama and pull gemma4:e4b — runs on most modern hardware." },
  { n: "03", title: "Configure & run", body: "Fill in a docker-compose.override.yml with your camera URLs and Twilio credentials, then docker compose up." },
  { n: "04", title: "Get alerted", body: "turtle-ai monitors continuously and texts you the moment something is wrong." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pt-20 pb-16 text-center max-w-3xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>
          SERC Software Foundation
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
          AI-Powered Monitoring for{" "}
          <span style={{ color: "var(--primary-light)" }}>Turtle Rehabilitation</span>
        </h1>
        <p className="text-lg mb-8" style={{ color: "var(--muted)" }}>
          turtle-ai is free, open-source software that watches your RTSP camera feeds around the
          clock, uses a local LLM to spot signs of distress, and sends you an alert — all without
          sending a single image to the cloud.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="https://github.com/lynnaloo/turtle-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            View on GitHub ↗
          </a>
          <Link
            href="/monitor"
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80 border"
            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
          >
            Live Monitor →
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
            style={{ color: "var(--muted)" }}
          >
            Get involved
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-center" style={{ color: "var(--foreground)" }}>
          How it works
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ n, title, body }) => (
            <div key={n} className="rounded-xl border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
              <p className="text-3xl font-bold mb-2" style={{ color: "var(--primary)" }}>{n}</p>
              <p className="font-semibold mb-1 text-sm">{title}</p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-center" style={{ color: "var(--foreground)" }}>
          Built for rehab centers
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map(({ icon, title, description }) => (
            <div key={title} className="rounded-xl border p-6" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
              <p className="text-3xl mb-3">{icon}</p>
              <p className="font-semibold mb-1">{title}</p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What it detects */}
      <section className="px-6 py-16 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          What the AI monitors
        </h2>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          A local Gemma 4 model analyzes each camera frame and flags these distress indicators:
        </p>
        <ul className="flex flex-wrap gap-3 justify-center">
          {indicators.map((i) => (
            <li
              key={i}
              className="px-4 py-2 rounded-full text-sm border"
              style={{ borderColor: "var(--primary)", color: "var(--primary-light)", background: "var(--surface)" }}
            >
              {i}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section
        className="mx-6 mb-16 rounded-2xl p-10 text-center"
        style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
      >
        <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Want to use turtle-ai at your facility?
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          It&apos;s free and open source. The SERC team can help you get set up.
        </p>
        <Link
          href="/contact"
          className="inline-block px-8 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
          style={{ background: "var(--accent)", color: "#1a1a1a" }}
        >
          Get in touch
        </Link>
      </section>
    </>
  );
}
