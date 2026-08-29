"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase-client";
import StaffDashboard from "@/components/staff-dashboard";

const ALLOWED_DOMAIN = process.env.NEXT_PUBLIC_STAFF_EMAIL_DOMAIN ?? "southeastreptile.org";

function isAllowedEmail(email: string | null): boolean {
  return !!email && email.endsWith(`@${ALLOWED_DOMAIN}`);
}

export default function StaffGate() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  async function handleSignIn() {
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      // user cancelled
    } finally {
      setSigningIn(false);
    }
  }

  async function handleSignOut() {
    await signOut(auth);
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-sm" style={{ color: "var(--muted)" }}>Loading…</p>
      </div>
    );
  }

  // Signed in but wrong domain
  if (user && !isAllowedEmail(user.email)) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="text-4xl mb-4">🔒</p>
        <h1
          className="text-2xl font-semibold mb-2"
          style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
        >
          Access restricted
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          This dashboard is only available to{" "}
          <span style={{ color: "var(--foreground)" }}>@{ALLOWED_DOMAIN}</span> accounts.
          You are signed in as <strong>{user.email}</strong>.
        </p>
        <button
          onClick={handleSignOut}
          className="px-5 py-2 rounded text-sm font-medium hover:opacity-80 transition-opacity"
          style={{ background: "var(--dark-btn)", color: "#fff" }}
        >
          Sign out
        </button>
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="text-4xl mb-4">🐢</p>
        <h1
          className="text-2xl font-semibold mb-2"
          style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
        >
          SERC Staff Dashboard
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          Sign in with your <strong>@{ALLOWED_DOMAIN}</strong> Google account to continue.
        </p>
        <button
          onClick={handleSignIn}
          disabled={signingIn}
          className="inline-flex items-center gap-3 px-6 py-3 rounded font-medium text-sm hover:opacity-80 transition-opacity disabled:opacity-50"
          style={{ background: "var(--dark-btn)", color: "#fff", fontFamily: "var(--sans)" }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path fill="#fff" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
            <path fill="rgba(255,255,255,0.7)" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
            <path fill="rgba(255,255,255,0.5)" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/>
            <path fill="rgba(255,255,255,0.3)" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/>
          </svg>
          {signingIn ? "Signing in…" : "Sign in with Google"}
        </button>
      </div>
    );
  }

  // Signed in with allowed domain — show dashboard
  return <StaffDashboard user={user} onSignOut={handleSignOut} />;
}
