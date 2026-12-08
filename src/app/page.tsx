import Link from "next/link";

const features = [
  {
    icon: "📷",
    title: "RTSP Camera Integration",
    description:
      "Connect any RTSP-enabled IP camera. Supports multiple cameras per installation — no proprietary hardware required.",
  },
  {
    icon: "🧠",
    title: "Local AI, Full Privacy",
    description:
      "Runs entirely on your hardware using Ollama. No images ever leave your facility or touch a cloud server.",
  },
  {
    icon: "📱",
    title: "Instant Distress Alerts",
    description:
      "Twilio SMS and WhatsApp notifications the moment a turtle shows signs of distress — day or night.",
  },
  {
    icon: "🔌",
    title: "Open API",
    description:
      "A push-based API lets dashboards, agents, and other tools receive live scan results automatically.",
  },
];

const indicators = [
  "Flipped over (plastron visible)",
  "Entrapment",
  "Unusual inactivity",
  "Aggressive interactions",
  "Eggs present",
];

const steps = [
  {
    n: "01",
    title: "Set up cameras",
    body: "Point any RTSP-enabled IP camera at your turtle habitats.",
  },
  {
    n: "02",
    title: "Pull the model",
    body: "Install Ollama and pull gemma4:e4b — runs on most modern hardware.",
  },
  {
    n: "03",
    title: "Configure & run",
    body: "Fill in a single config file with your camera URLs and Twilio credentials, then docker compose up.",
  },
  {
    n: "04",
    title: "Get alerted",
    body: "turtle-ai monitors around the clock and texts you the moment something is wrong.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative flex flex-col lg:flex-row min-h-[520px]"
      >
        {/* Left — text */}
        <div
          className="flex-1 flex flex-col justify-center px-8 sm:px-14 py-20"
          style={{ background: "var(--surface)" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--accent)", fontFamily: "var(--sans)" }}
          >
            Southeastern Reptile Conservation
          </p>
          <h1
            className="text-5xl sm:text-6xl font-semibold leading-[1.1] mb-6"
            style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
          >
            AI monitoring
            <br />
            <em className="font-normal not-italic" style={{ color: "var(--primary)" }}>
              for turtle
            </em>
            <br />
            rehabilitation.
          </h1>
          <p
            className="text-base max-w-md mb-8 leading-relaxed"
            style={{ color: "var(--muted)", fontFamily: "var(--sans)" }}
          >
            turtle-ai is free, open-source software that watches your RTSP camera
            feeds around the clock, uses a local AI model to detect signs of
            distress, and sends you an alert — without sending a single image to
            the cloud.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/Southeastreptile/turtle-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded font-medium text-sm hover:opacity-80 transition-opacity"
              style={{ background: "var(--dark-btn)", color: "#fff", fontFamily: "var(--sans)" }}
            >
              View on GitHub ↗
            </a>
            <Link
              href="/monitor"
              className="px-6 py-2.5 rounded font-medium text-sm border hover:bg-white transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--foreground)", fontFamily: "var(--sans)" }}
            >
              Live Monitor →
            </Link>
          </div>
        </div>

        {/* Right — turtle photo */}
        <div
          className="flex-1 min-h-64 lg:min-h-0 relative flex items-end"
          style={{ background: "#2a2419" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/box-turtle-hero.jpg"
            alt="Eastern box turtle"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          <p
            className="relative z-10 p-6 text-xs italic"
            style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--serif)", textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
          >
            Eastern box turtle — Hampton Roads, Virginia
          </p>
        </div>
      </section>

      {/* ── Why ── */}
      <section className="px-6 sm:px-14 py-20 max-w-5xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
              style={{ color: "var(--accent)", fontFamily: "var(--sans)" }}
            >
              Why it exists
            </p>
            <h2
              className="text-4xl font-semibold leading-tight mb-6"
              style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
            >
              Wildlife rehab never
              <br />
              <em className="font-normal" style={{ color: "var(--primary)" }}>
                stops for the night.
              </em>
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
              Most wildlife rehabilitation centers are small nonprofits run by dedicated volunteers.
              They can&apos;t afford round-the-clock staffing, and commercial monitoring systems
              built for agriculture or security don&apos;t understand turtle welfare.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              turtle-ai was built at SERC to fill that gap. It watches enclosures through the night,
              understands what distress looks like for turtles specifically, and sends an alert when
              something is wrong. No subscription. No cloud. No ongoing cost.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                stat: "24/7",
                label: "Continuous monitoring without additional staffing",
              },
              {
                stat: "$0",
                label: "No API tokens, subscriptions, or cloud fees",
              },
              {
                stat: "100%",
                label: "Local processing — images never leave your facility",
              },
            ].map(({ stat, label }) => (
              <div
                key={stat}
                className="rounded-lg border p-6 flex items-center gap-6"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <p
                  className="text-4xl font-semibold flex-shrink-0 w-24"
                  style={{ fontFamily: "var(--serif)", color: "var(--primary)" }}
                >
                  {stat}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="px-6 sm:px-14 py-20 max-w-5xl mx-auto w-full">
        <h2
          className="text-4xl font-semibold mb-2"
          style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
        >
          How it works
        </h2>
        <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>
          From cameras to alert in four steps.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ n, title, body }) => (
            <div
              key={n}
              className="rounded-lg border p-6"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <p
                className="text-3xl font-semibold mb-3 leading-none"
                style={{ fontFamily: "var(--serif)", color: "var(--primary)" }}
              >
                {n}
              </p>
              <p className="font-semibold text-sm mb-1.5" style={{ fontFamily: "var(--sans)" }}>
                {title}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Local AI callout ── */}
      <section
        className="py-14 px-6 sm:px-14"
        style={{ background: "#2a2419", color: "#fff" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-2xl sm:text-3xl font-semibold leading-snug"
            style={{ fontFamily: "var(--serif)" }}
          >
            Because the AI runs entirely on local hardware, no images are ever
            transmitted to a remote datacenter, and there are no API tokens to
            purchase or renew. For small nonprofits, that means no ongoing cost
            and no usage limits. The system runs as long as your hardware does.
          </p>
        </div>
      </section>

      {/* ── What it detects ── */}
      <section
        className="py-20 px-6 sm:px-14"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1">
            <h2
              className="text-4xl font-semibold mb-4"
              style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
            >
              What the AI monitors
            </h2>
            <p className="text-sm mb-8 leading-relaxed max-w-md" style={{ color: "var(--muted)" }}>
              A local Gemma 4 model analyzes each camera frame and flags these
              distress indicators. When one is detected, a Twilio alert fires
              within seconds.
            </p>
            <ul className="flex flex-col gap-2">
              {indicators.map((i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "var(--primary)" }}
                  />
                  <span style={{ color: "var(--foreground)" }}>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {features.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-lg border p-5"
                style={{ background: "#fff", borderColor: "var(--border)" }}
              >
                <p className="text-2xl mb-2">{icon}</p>
                <p
                  className="font-semibold text-sm mb-1.5"
                  style={{ fontFamily: "var(--sans)", color: "var(--foreground)" }}
                >
                  {title}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERC callout ── */}
      <section className="px-6 sm:px-14 py-20 max-w-5xl mx-auto w-full">
        <div
          className="rounded-lg border p-10 flex flex-col sm:flex-row gap-8 items-start"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <div className="flex-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--accent)", fontFamily: "var(--sans)" }}
            >
              About SERC
            </p>
            <h2
              className="text-3xl font-semibold mb-3 leading-tight"
              style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
            >
              Protecting native species
              <br />
              <em className="font-normal" style={{ color: "var(--muted)" }}>
                in Hampton Roads, Virginia
              </em>
            </h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              Southeastern Reptile Conservation is a 501(c)(3) nonprofit providing
              permitted wildlife rehabilitation for native reptiles and amphibians.
              turtle-ai was built to help SERC — and organizations like it — monitor
              animals around the clock without additional staffing.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.southeastreptile.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded text-sm font-medium hover:opacity-80 transition-opacity"
                style={{ background: "var(--dark-btn)", color: "#fff", fontFamily: "var(--sans)" }}
              >
                Visit SERC ↗
              </a>
              <Link
                href="/contact"
                className="px-5 py-2 rounded text-sm font-medium border hover:bg-white transition-colors"
                style={{ borderColor: "var(--border)", color: "var(--foreground)", fontFamily: "var(--sans)" }}
              >
                Use turtle-ai at your facility →
              </Link>
            </div>
          </div>
          <div
            className="rounded-lg w-32 h-32 flex items-center justify-center text-6xl flex-shrink-0"
            style={{ background: "var(--surface-raised)" }}
          >
            🐢
          </div>
        </div>
      </section>

      {/* ── Open source CTA ── */}
      <section
        className="py-16 text-center px-6"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <h2
          className="text-3xl font-semibold mb-3"
          style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
        >
          Free and open source
        </h2>
        <p className="text-sm mb-6 max-w-md mx-auto" style={{ color: "var(--muted)" }}>
          turtle-ai is MIT licensed and free to use. The SERC team can help
          your organization get set up.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="https://github.com/Southeastreptile"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded font-medium text-sm hover:opacity-80 transition-opacity"
            style={{ background: "var(--dark-btn)", color: "#fff" }}
          >
            GitHub ↗
          </a>
          <Link
            href="/contact"
            className="px-6 py-2.5 rounded font-medium text-sm border hover:bg-white transition-colors"
            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
          >
            Get in touch
          </Link>
        </div>

        {/* SERC attribution */}
        <p className="mt-10 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--sans)" }}>
          🐢 Powered by{" "}
          <a
            href="https://www.southeastreptile.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-70 transition-opacity font-medium"
            style={{ color: "var(--foreground)" }}
          >
            Southeastern Reptile Conservation
          </a>
          {" "}— a 501(c)(3) nonprofit in Hampton Roads, Virginia
        </p>
      </section>
    </>
  );
}
