"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import { Avatar } from "@pinguin/ui";
import ServerSelector from "./ServerSelector";
import ThemeSelector from "./ThemeSelector";
import { getAvatarUrl } from "@/lib/utils";

interface HeaderProps {
  user: {
    id: string;
    username: string;
    avatar: string | null;
    isDonor?: boolean;
    isOwner?: boolean;
  } | null;
  onMenuToggle: () => void;
  onLogout: () => void;
  guildId?: string;
  onSearch?: () => void;
}

const CRUMB_LABEL: Record<string, string> = {
  servers: "serveurs",
  dashboard: "vue d’ensemble",
  owner: "administration",
  docs: "documentation",
  soutien: "support",
  stats: "statistiques",
};

export default function Header({
  user,
  onMenuToggle,
  onLogout,
  guildId,
  onSearch,
}: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const segments = pathname.split("/").filter(Boolean);
  const section = segments[0] ?? "dashboard";
  const page = segments[1];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="app__bar">
      <div className="shell app__bar-inner">
        <div className="app__bar-left">
          <button
            type="button"
            onClick={onMenuToggle}
            className="btn btn--icon"
            aria-label="Afficher le menu"
            title="Menu"
          >
            <span aria-hidden="true" style={{ fontSize: "0.95rem", lineHeight: 1 }}>
              ≡
            </span>
          </button>

          <nav className="crumbs" aria-label="fil d’Ariane">
            <Link href="/dashboard" className="crumbs__link">
              pinguin boat
            </Link>
            <span aria-hidden="true" className="crumbs__sep">
              /
            </span>
            <span className="crumbs__current">
              {CRUMB_LABEL[section] ?? section}
            </span>
            {page && (
              <>
                <span aria-hidden="true" className="crumbs__sep">
                  /
                </span>
                <span className="crumbs__current">{page}</span>
              </>
            )}
          </nav>
        </div>

        <div className="app__bar-right">
          {guildId && <ServerSelector guildId={guildId} />}

          {onSearch && (
            <button
              type="button"
              onClick={onSearch}
              className="btn btn--icon"
              aria-label="Ouvrir la recherche"
              aria-keyshortcuts="Control+K Meta+K"
              title="⌘K"
            >
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}

          {user && (
            <div className="app__user-menu" ref={menuRef}>
              <button
                type="button"
                className="app__avatar-button"
                aria-expanded={menuOpen}
                aria-label="Menu du compte"
                title={user.username}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <Avatar
                  src={getAvatarUrl(user) ?? undefined}
                  name={user.username}
                  size={28}
                />
                <ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" />
              </button>

              {menuOpen && (
                <div className="menu-panel app__user-dropdown">
                  <ThemeSelector
                    isSupporter={Boolean(user.isDonor || user.isOwner)}
                  />
                  <Link
                    href="/soutien"
                    className="menu-row"
                    onClick={() => setMenuOpen(false)}
                  >
                    Support
                  </Link>
                  <button type="button" className="menu-row" onClick={onLogout}>
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
