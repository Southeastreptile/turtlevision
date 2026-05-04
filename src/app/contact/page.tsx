export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>
          SERC Software Foundation
        </p>
        <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Get involved
        </h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          turtle-ai is open source and free to use. If you&apos;re a wildlife rehabilitation
          organization interested in deploying it, the SERC team can help you get set up, whether
          that&apos;s camera selection, hardware sizing, or a custom configuration.
        </p>
      </div>

      <form
        action="https://formspree.io/f/placeholder"
        method="POST"
        className="flex flex-col gap-5"
      >
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
              style={{ background: "var(--surface-raised)", borderColor: "var(--border)", color: "var(--foreground)" }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="org" className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
              Organization
            </label>
            <input
              id="org"
              name="organization"
              type="text"
              className="rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
              style={{ background: "var(--surface-raised)", borderColor: "var(--border)", color: "var(--foreground)" }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
            style={{ background: "var(--surface-raised)", borderColor: "var(--border)", color: "var(--foreground)" }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us about your setup — how many tanks, what cameras you're using, or anything else."
            className="rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors resize-none"
            style={{ background: "var(--surface-raised)", borderColor: "var(--border)", color: "var(--foreground)" }}
          />
        </div>

        <button
          type="submit"
          className="self-start px-8 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
          style={{ background: "var(--primary)", color: "#fff" }}
        >
          Send message
        </button>
      </form>

      <div
        className="mt-10 rounded-xl border p-5 text-sm"
        style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--muted)" }}
      >
        <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
          Prefer GitHub?
        </p>
        <p>
          Open an issue or discussion on the{" "}
          <a
            href="https://github.com/lynnaloo/turtle-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-80"
            style={{ color: "var(--primary-light)" }}
          >
            turtle-ai repository
          </a>
          .
        </p>
      </div>
    </div>
  );
}
