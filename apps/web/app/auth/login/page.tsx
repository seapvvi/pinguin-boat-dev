'use client';

export const dynamic = 'force-dynamic';

import { Logo } from '@pinguin/ui';

export default function LoginPage() {
  return (
    <main
      id="main"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
      }}
    >
      <div className="shell" style={{ maxWidth: '26rem' }}>
        <Logo withText size={30} />

        <div style={{ marginTop: 'clamp(2rem, 5vw, 3rem)' }}>
          <h1 className="page-title">Connexion</h1>
          <p className="note" style={{ marginTop: '0.8rem' }}>
            Utilisez votre compte Discord. Aucun mot de passe n’est stocké ici.
          </p>

          <a
            className="btn btn--solid btn--block login__button"
            href="/api/auth/login"
          >
            Continuer avec Discord
          </a>

          <p className="caption" style={{ marginTop: '1.2rem' }}>
            Aucun cookie publicitaire, aucune analytics.
          </p>
        </div>
      </div>
    </main>
  );
}
