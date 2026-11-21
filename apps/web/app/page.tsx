import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BellOff, Blocks, ScrollText } from "lucide-react";
import LandingClient from "./landing-client";
import { DashboardVisual } from "@/components/landing/DashboardVisual";
import { MODULES, FEATURES } from "@/lib/landing-data";
import "./page.css";

export const metadata: Metadata = {
  title: "pinguin boat — le bot Discord qui se fait oublier",
  description:
    "19 modules, un dashboard et aucune commande à mémoriser. Modération, musique, niveaux, tickets et giveaways, configurés depuis le web. Gratuit pendant l'alpha.",
};

const FEATURE_ICONS = {
  blocks: Blocks,
  scroll: ScrollText,
  bell: BellOff,
};

const PRODUCT_POINTS = [
  {
    title: "Vue d'ensemble",
    desc: "Les chiffres du serveur en un coup d'œil.",
  },
  {
    title: "Modules",
    desc: "Un interrupteur et des réglages par module.",
  },
  {
    title: "Audit",
    desc: "Chaque action, avec son auteur et sa date.",
  },
];

const FAQ = [
  {
    q: "C'est gratuit ?",
    a: "Oui. Tous les modules sont disponibles pendant l'alpha.",
  },
  {
    q: "Il faut un compte ?",
    a: "Non. Votre compte Discord suffit.",
  },
  {
    q: "Et mes données ?",
    a: "Aucun cookie publicitaire, aucune analytics.",
  },
];

export default function LandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "pinguin boat",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Discord",
    inLanguage: "fr",
    description:
      "Un bot Discord et un dashboard : 19 modules configurables depuis le web, sans commande à mémoriser.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };

  return (
    <div className="landing">
      <script
        type="application/ld+json"
        // Static, developer-authored payload — no user input is interpolated.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingClient />

      <section className="folio">
        <div className="shell">
          <header className="sec-head js-fade">
            <span className="sec-head__mark" aria-hidden="true">三</span>
            <h2 className="section-title">Trois raisons de l&apos;utiliser.</h2>
          </header>

          <div className="folio-cards js-fade">
            {FEATURES.map((f, i) => {
              const Icon = FEATURE_ICONS[f.icon];
              return (
                <article className="folio-card" key={f.title}>
                  <span className="folio-card__mark" aria-hidden="true">
                    {["管", "記", "静"][i]}
                  </span>
                  <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="card-title">{f.title}</h3>
                  <p className="note">{f.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="folio" id="modules">
        <div className="shell">
          <header className="sec-head js-fade">
            <span className="sec-head__mark" aria-hidden="true">模</span>
            <h2 className="section-title">
              19 modules. Un interrupteur chacun.
            </h2>
            <p className="sec-head__note">
              Activez seulement ce dont votre serveur a besoin.
            </p>
          </header>

          <div className="modules-grid reveal-stagger">
            {MODULES.map((m, i) => (
              <article
                className="module-card"
                key={m.name}
                style={{ "--i": Math.min(i, 12) } as CSSProperties}
              >
                <span className="module-card__mark" aria-hidden="true">
                  {{ modération: "警", communauté: "社", configuration: "設", divertissement: "遊" }[m.category]}
                </span>
                <span className="module-card__cat">{m.category}</span>
                <h3 className="module-card__name">{m.name}</h3>
                <p className="module-card__desc">{m.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="folio" id="produit">
        <div className="shell">
          <header className="sec-head js-fade">
            <span className="sec-head__mark" aria-hidden="true">見</span>
            <h2 className="section-title">Tout votre serveur, sur un écran.</h2>
            <p className="sec-head__note">
              Une seule interface pour configurer, vérifier et corriger.
            </p>
          </header>

          <div className="product__grid js-fade">
            <div className="product__shot">
              <DashboardVisual />
            </div>
            <ul className="product__points">
              {PRODUCT_POINTS.map((p, i) => (
                <li key={p.title}>
                  <span className="product__point-mark" aria-hidden="true">
                    {["見", "管", "記"][i]}
                  </span>
                  <h3 className="card-title">{p.title}</h3>
                  <p className="note">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="folio" id="faq">
        <div className="shell">
          <header className="sec-head js-fade">
            <span className="sec-head__mark" aria-hidden="true">問</span>
            <h2 className="section-title">Questions fréquentes.</h2>
          </header>

          <div className="faq js-fade">
            {FAQ.map((row) => (
              <details className="faq__row" key={row.q}>
                <summary>{row.q}</summary>
                <p className="faq__answer">{row.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="folio cta-final">
        <div className="shell cta-final__inner js-fade">
          <span className="cta-final__mark" aria-hidden="true">入</span>
          <h2 className="section-title">Commencez avec un serveur.</h2>
          <p className="note">Gratuit pendant l&apos;alpha. Aucune carte bancaire.</p>
          <Link
            href="/auth/login"
            className="btn btn--solid"
            prefetch={false}
          >
            Ouvrir le dashboard
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="shell">
          <div className="footer__inner">
            <div className="footer__col">
              <span className="brand__name">
                <span className="glyph glyph--mark" aria-hidden="true">企</span>{" "}
                pinguin boat
              </span>
              <span className="caption">Gratuit pendant l&apos;alpha.</span>
            </div>

            <div className="footer__col">
              <span className="label">Pages</span>
              <a className="footer__link" href="#modules">Modules</a>
              <a className="footer__link" href="#produit">Produit</a>
              <a className="footer__link" href="#faq">FAQ</a>
            </div>

            <div className="footer__col">
              <span className="label">Liens</span>
              <a className="footer__link" href="https://discord.gg/EJHhcYkXMQ" target="_blank" rel="noopener noreferrer">Discord</a>
              <a className="footer__link" href="https://github.com/seapvvi/pinguin-boat" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="footer__link" href="https://docs.pinguin.ovh" target="_blank" rel="noopener noreferrer">Docs</a>
            </div>
          </div>

          <div className="footer__base">
            <span className="caption">
              <span className="footer__mark" aria-hidden="true">印</span> © 2026 pinguin boat
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
