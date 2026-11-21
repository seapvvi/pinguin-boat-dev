"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Logo } from "@pinguin/ui";
import Sidebar from "./Sidebar";
import Header from "./Header";
import OwnerPopupListener from "./OwnerPopupListener";
import CommandPalette from "./CommandPalette";
import { SUPPORTER_STORAGE_KEY } from "@pinguin/shared/themes";
import { getUser, logout as authLogout, type User } from "@/lib/auth";
import { usePreview } from "@/lib/preview";

interface DashboardLayoutProps {
  children: ReactNode;
  guildId?: string;
}

export default function DashboardLayout({
  children,
  guildId,
}: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const preview = usePreview();

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024)
      setSidebarOpen(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const u = await getUser();
      if (cancelled) return;
      if (!u) {
        router.replace("/auth/login");
        return;
      }
      setUser(u);
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (!user) return;
    try {
      localStorage.setItem(
        SUPPORTER_STORAGE_KEY,
        user.isDonor || user.isOwner ? "1" : "0",
      );
    } catch {
      /* storage unavailable */
    }
  }, [user]);

  async function handleLogout() {
    await authLogout();
    router.replace("/auth/login");
  }

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "1.5rem",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Logo withText size={26} />
          <p className="caption" style={{ marginTop: "0.9rem" }}>
            Chargement…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Sidebar
        user={user}
        isOpen={sidebarOpen}
        onClose={() => {
          if (typeof window !== "undefined" && window.innerWidth < 1024)
            setSidebarOpen(false);
        }}
        onLogout={handleLogout}
      />

      <div className={sidebarOpen ? "app__main app__main--open" : "app__main"}>
        <Header
          user={user}
          onMenuToggle={() => setSidebarOpen((v) => !v)}
          onLogout={handleLogout}
          guildId={guildId}
          onSearch={() => setPaletteOpen(true)}
        />

        {preview && (
          <p className="caption app__preview-note" role="status">
            Aperçu · données d&apos;exemple, aucune session Discord. Les
            modifications sont désactivées.
          </p>
        )}

        <main id="main" className="app__body">
          <div key={pathname} className="app__page">
            {children}
          </div>
        </main>

        <footer className="app__footer">
          <div className="shell app__footer-inner">
            <span className="caption">© 2026 pinguin boat</span>
            <span className="caption">
              <Link href="/docs">Docs</Link> · <Link href="/soutien">Support</Link>{" "}
              ·{" "}
              <a
                href="https://discord.gg/EJHhcYkXMQ"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discord
              </a>
            </span>
          </div>
        </footer>
      </div>

      <CommandPalette
        isOwner={Boolean(user?.isOwner)}
        guideId={guildId ?? null}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
      />

      <OwnerPopupListener enabled={Boolean(user?.isOwner) && !preview} />
    </div>
  );
}
