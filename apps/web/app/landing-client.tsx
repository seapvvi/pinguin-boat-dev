"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { MODULES } from "@/lib/landing-data";
import { DashboardVisual } from "@/components/landing/DashboardVisual";

interface Stats {
  guilds: number;
  users: number;
}

/** 'pending' while /api/stats/public is in flight, so the hero never shows
 *  invented zeros. */
type StatsState = "pending" | "up" | "down";

const numberFormat = new Intl.NumberFormat("fr-FR");

const navLinks = [
  { href: "#modules", label: "Modules" },
  { href: "#produit", label: "Produit" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingClient() {
  const [user, setUser] = useState<
    { id: string; username: string } | null | undefined
  >(undefined);
  const [stats, setStats] = useState<Stats>({ guilds: 0, users: 0 });
  const [statsState, setStatsState] = useState<StatsState>("pending");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setUser(d?.data ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/stats/public")
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        const data = d?.data ?? d ?? {};
        setStats({
          guilds: Number(data.totalGuilds ?? data.guilds ?? 0),
          users: Number(data.totalUsers ?? data.members ?? 0),
        });
        setStatsState("up");
      })
      .catch(() => {
        /* never print a zero the api did not return */
        setStatsState("down");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const pending = statsState === "pending";

  /** skeleton while loading, an em dash when the api is unreachable. */
  const metaValue = (value: number) => {
    if (pending) return <span className="skeleton" aria-hidden="true" />;
    if (statsState === "down") return "—";
    return numberFormat.format(value);
  };

  return (
    <>
      <header className="landing__bar">
        <div className="shell landing__bar-inner">
          <Link href="/" className="brand" aria-label="pinguin boat, accueil">
            <span className="brand__mark cjk" aria-hidden="true">
              企
            </span>
            <span className="brand__name">pinguin boat</span>
          </Link>

          <nav
            className={`nav${menuOpen ? " nav--open" : ""}`}
            aria-label="navigation principale"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                className="nav__link"
                href={l.href}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="landing__bar-actions">
            <button
              type="button"
              className="btn btn--icon nav__menu-btn"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span aria-hidden="true" style={{ fontSize: "0.9rem", lineHeight: 1 }}>
                {menuOpen ? "×" : "≡"}
              </span>
            </button>
            <Link
              href={user ? "/servers" : "/auth/login"}
              className="btn landing__cta"
              prefetch={false}
            >
              Ouvrir le dashboard
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <span className="glyph glyph--watermark hero__watermark" aria-hidden="true">
            静
          </span>
          <div className="shell hero__grid">
            <div className="hero__content">
              <p className="hero__eyebrow reveal" style={{ "--reveal-delay": "0ms" } as CSSProperties}>
                <span className="glyph glyph--soft" aria-hidden="true">企</span>
                bot discord + dashboard
              </p>

              <h1 className="hero__title reveal" style={{ "--reveal-delay": "90ms" } as CSSProperties}>
                Le bot Discord qui se fait oublier.
              </h1>

              <p className="hero__lead reveal" style={{ "--reveal-delay": "180ms" } as CSSProperties}>
                19 modules. Un dashboard. Aucune commande à mémoriser.
              </p>

              <div className="hero__actions reveal" style={{ "--reveal-delay": "260ms" } as CSSProperties}>
                <Link
                  href={user ? "/servers" : "/auth/login"}
                  className="btn btn--solid"
                  prefetch={false}
                >
                  Ouvrir le dashboard
                </Link>
                <a className="btn" href="#modules">
                  Voir les modules
                </a>
              </div>

              <div className="hero__meta reveal" style={{ "--reveal-delay": "340ms" } as CSSProperties}>
                <div className="hero__meta-item">
                  <span className="hero__meta-key">modules</span>
                  <span className="hero__meta-value">{MODULES.length}</span>
                </div>
                <div className="hero__meta-item">
                  <span className="hero__meta-key">serveurs</span>
                  <span className="hero__meta-value">{metaValue(stats.guilds)}</span>
                </div>
                <div className="hero__meta-item">
                  <span className="hero__meta-key">membres</span>
                  <span className="hero__meta-value">{metaValue(stats.users)}</span>
                </div>
              </div>
            </div>

            <div className="hero__figure reveal" style={{ "--reveal-delay": "200ms" } as CSSProperties}>
              <DashboardVisual />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
