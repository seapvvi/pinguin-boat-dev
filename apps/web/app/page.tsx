import type { Metadata } from "next";
import Link from "next/link";
import LandingClient from "./landing-client";
import { MODULES, FEATURES } from "@/lib/landing-data";
import "./page.css";

export const metadata: Metadata = {
  title: "pinguin boat — the bot you forget about",
  description:
    "Nineteen modules, one dashboard, no commands to memorize. Free during the alpha.",
};

const FAQ = [
  {
    q: "Is it free?",
    a: "Yes. Every module is available while the alpha runs.",
  },
  {
    q: "Do I need an account?",
    a: "No. Your Discord account is the account.",
  },
  {
    q: "What about my data?",
    a: "No advertising cookies, no third-party analytics.",
  },
  {
    q: "Is it open source?",
    a: "Yes. Fork it, read it, change it — the code is public.",
  },
];

export default function LandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "pinguin boat",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Discord",
    inLanguage: "en",
    description:
      "A Discord bot and a dashboard: nineteen modules configured from the web, with no command to memorize.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="landing">
      <script
        type="application/ld+json"
        // Static, developer-authored payload — no user input is interpolated.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingClient />

      {/* ── marquee: the signature band between hero and reasons ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span className="marquee__group">
            pinguin boat <i>·</i> the bot you forget about <i>·</i> 19 modules{" "}
            <i>·</i> open source <i>·</i>&nbsp;
          </span>
          <span className="marquee__group">
            pinguin boat <i>·</i> the bot you forget about <i>·</i> 19 modules{" "}
            <i>·</i> open source <i>·</i>&nbsp;
          </span>
        </div>
      </div>

      {/* ── 01 · focus: one wide statement, then an indexed ledger ── */}
      <section className="sec sec--focus" id="focus" data-glyph="静">
        <div className="wrap sec__in sec__in--no-plate" data-fade>
          <div className="sec__head">
            <p className="aside">
              <span className="cjk" aria-hidden="true">
                静
              </span>
            </p>
            <h2 className="section-title">
              a whole bot, not a pile of commands.
            </h2>
            <p className="note">
              everything happens from the dashboard. no prefix to memorize, no
              command list to keep open — you set it once and it stays out of
              the way.
            </p>
          </div>

          <ol className="ledger">
            {FEATURES.map((f, i) => (
              <li key={f.index}>
                <span className="ledger__n">
                  {f.index}
                  <span className="ledger__tag">{f.glyph}</span>
                </span>
                <h3 className="ledger__title">{f.title}</h3>
                <p className="ledger__text">
                  {
                    [
                      "no noise, no spam, nothing that gets in the way of a conversation.",
                      "every module is a switch you can flip, per server, in seconds.",
                      "moderation, logs and audit so you always know what happened.",
                    ][i]
                  }
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── a thin band: the honest status line ── */}
      <aside className="band" aria-label="project status">
        <div className="wrap band__in" data-fade>
          <p className="band__k">
            <span className="cjk" aria-hidden="true">
              無
            </span>
            <span>status</span>
          </p>
          <p className="band__t">alpha, and free while it runs.</p>
          <p className="band__d">
            nineteen modules are live. more may follow — the code is open, so
            you can watch it grow.
          </p>
          <a className="band__a" href="#modules">
            see the modules <span aria-hidden="true">→</span>
          </a>
        </div>
      </aside>

      {/* ── 02 · community: three cards with a character each ── */}
      <section className="sec sec--community" id="community" data-glyph="群">
        <div className="wrap sec__in sec__in--no-plate" data-fade>
          <div className="sec__head">
            <p className="aside">
              <span className="cjk" aria-hidden="true">
                群
              </span>
            </p>
            <h2 className="section-title">it's a community first.</h2>
            <p className="note">
              a group of people who like building things and picking software
              apart. come in with an idea, a question or a bug — all three work.
            </p>
          </div>

          <div className="body">
            <div className="cards">
              <article className="card">
                <span className="card__cjk cjk" aria-hidden="true">
                  換
                </span>
                <h3 className="card-title">made to be changed.</h3>
                <p>
                  everything we publish is open source, so you can fork it and
                  fit it to your own server.
                </p>
              </article>
              <article className="card">
                <span className="card__cjk cjk" aria-hidden="true">
                  家
                </span>
                <h3 className="card-title">one place for everyone.</h3>
                <p>same community, whatever os or setup you happen to run.</p>
              </article>
              <article className="card">
                <span className="card__cjk cjk" aria-hidden="true">
                  協
                </span>
                <h3 className="card-title">let's build together.</h3>
                <p>
                  issues, pull requests and half-formed ideas are all welcome.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · modules ── */}
      <section className="sec" id="modules" data-glyph="模">
        <div className="wrap sec__in sec__in--no-plate" data-fade>
          <div className="sec__head">
            <p className="aside">
              <span className="cjk" aria-hidden="true">
                模
              </span>
            </p>
            <h2 className="section-title">everything installed.</h2>
            <p className="note">
              nineteen modules, all included. no add-ons, no tiers, no locked
              features.
            </p>
          </div>

          <ul className="mod-list">
            {MODULES.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 04 · faq ── */}
      <section className="sec" id="faq" data-glyph="問">
        <div className="wrap sec__in sec__in--no-plate" data-fade>
          <div className="sec__head">
            <p className="aside">
              <span className="cjk" aria-hidden="true">
                問
              </span>
            </p>
            <h2 className="section-title">common questions.</h2>
          </div>

          <div className="faq__q">
            {FAQ.map((row) => (
              <details className="qa" key={row.q}>
                <summary>{row.q}</summary>
                <p>{row.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · join: the last call, on paper ── */}
      <section className="sec sec--join" id="join">
        <div className="wrap sec__in sec__in--no-plate" data-fade>
          <div className="sec__head">
            <p className="aside">
              <span className="cjk" aria-hidden="true">
                入
              </span>
            </p>
            <h2 className="section-title">join us early.</h2>
            <p className="note">
              the alpha is the best moment to show up — everything is free while
              it runs.
            </p>
            <Link href="/auth/login" className="btn btn--big" prefetch={false}>
              add to discord <span aria-hidden="true">→</span>
            </Link>
            <span className="seal cjk" aria-hidden="true">
              印
            </span>
          </div>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="ftr">
        <div className="wrap ftr__in" data-fade>
          <p className="ftr__brand">
            <span className="logo__cjk cjk" aria-hidden="true">
              企
            </span>
            pinguin boat{" "}
            <span className="ftr__c">
              © <span data-year>2026</span>
            </span>
          </p>
          <nav className="ftr__nav" aria-label="site">
            <a
              href="https://discord.gg/EJHhcYkXMQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              discord
            </a>
            <a
              href="https://github.com/seapvvi/pinguin-boat"
              target="_blank"
              rel="noopener noreferrer"
            >
              github
            </a>
            <a href="#top">top ↑</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
