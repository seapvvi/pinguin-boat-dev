"use client";

export const dynamic = "force-dynamic";

import { Logo } from "@pinguin/ui";

export default function LoginPage() {
  return (
    <main id="main" className="auth">
      <div className="auth__card">
        <div className="auth__head">
          <Logo withText size={28} />
          <span className="auth__seal cjk" aria-hidden="true">
            企
          </span>
        </div>

        <h1 className="auth__title">Sign in</h1>
        <p className="note">
          Your Discord account is the account. No password is stored here.
        </p>

        <a
          className="btn btn--solid btn--block auth__cta"
          href="/api/auth/login"
        >
          Continue with Discord
        </a>

        <div className="auth__foot">
          <span className="caption">no advertising cookies</span>
          <span className="caption">no analytics</span>
        </div>
      </div>
    </main>
  );
}
