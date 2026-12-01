"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";

interface Stats {
  guilds: number;
  users: number;
}

/** 'pending' while /api/stats/public is in flight, so the hero never shows
 *  invented zeros. */
type StatsState = "pending" | "up" | "down";

const numberFormat = new Intl.NumberFormat("en-US");

const navLinks = [
  { href: "#focus", label: "focus" },
  { href: "#community", label: "community" },
  { href: "#modules", label: "modules" },
  { href: "#faq", label: "faq" },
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

  // reveal each [data-fade] block once, the first time it enters view.
  // without IntersectionObserver, or with reduced motion, nothing is hidden.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>(".landing [data-fade]"),
    );
    if (reduced.matches || !("IntersectionObserver" in window)) {
      for (const el of blocks) el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    for (const el of blocks) io.observe(el);
    return () => io.disconnect();
  }, []);

  const pending = statsState === "pending";
  const ctaHref = user ? "/servers" : "/auth/login";

  /** skeleton while loading, an em dash when the api is unreachable. */
  const metaValue = (value: number) => {
    if (pending) return <span className="skeleton" aria-hidden="true" />;
    if (statsState === "down") return "—";
    return numberFormat.format(value);
  };

  return (
    <>
      <header className="hdr">
        <div className="wrap hdr__in">
          <Link href="/" className="logo" aria-label="pinguin boat, home">
            <span className="logo__cjk cjk" aria-hidden="true">
              企
            </span>
            pinguin boat
          </Link>

          <nav
            className={`nav${menuOpen ? " is-open" : ""}`}
            aria-label="primary"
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

          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            menu
          </button>

          <Link href={ctaHref} className="btn hdr__cta" prefetch={false}>
            add to discord
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <span className="hero__watermark" aria-hidden="true">
            舟
          </span>
          <div className="wrap hero__in" data-fade>
            <div className="hero__grid">
              <div className="hero__content">
                <p className="aside">
                  <span className="cjk" aria-hidden="true">
                    企
                  </span>
                </p>
                <h1 className="hero__title">
                  the bot you <em>forget about</em>.
                </h1>
                <p className="lead">
                  open source discord bot, nineteen modules, one dashboard.
                </p>
                <ul className="tag-row">
                  <li className="tag">discord</li>
                  <li className="tag">open source</li>
                  <li className="tag">alpha</li>
                </ul>

                <div
                  className="hero__meta reveal"
                  style={{ "--reveal-delay": "300ms" } as CSSProperties}
                >
                  <div className="hero__meta-item">
                    <span className="hero__meta-key">modules</span>
                    <span className="hero__meta-value">19</span>
                  </div>
                  <div className="hero__meta-item">
                    <span className="hero__meta-key">servers</span>
                    <span className="hero__meta-value">
                      {metaValue(stats.guilds)}
                    </span>
                  </div>
                  <div className="hero__meta-item">
                    <span className="hero__meta-key">members</span>
                    <span className="hero__meta-value">
                      {metaValue(stats.users)}
                    </span>
                  </div>
                </div>

                <div className="hero__actions">
                  <Link
                    href={ctaHref}
                    className="btn btn--big"
                    prefetch={false}
                  >
                    add to discord <span aria-hidden="true">→</span>
                  </Link>
                  <a className="link-arrow" href="#modules">
                    see the modules
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
