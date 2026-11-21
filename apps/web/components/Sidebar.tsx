'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Avatar, Logo } from '@pinguin/ui';
import { getAvatarUrl } from '@/lib/utils';
import ServerSelector from './ServerSelector';
import ThemeSelector from './ThemeSelector';

interface SidebarProps {
  user: {
    id: string;
    username: string;
    avatar: string | null;
    isOwner: boolean;
    isDonor?: boolean;
  } | null;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

interface NavItem {
  label: string;
  href: string;
  guildPage?: boolean;
}

function guildHref(guildId: string | null, base: string, isGuildPage: boolean): string {
  if (!isGuildPage) return base;
  if (!guildId) return `/servers?redirect=${encodeURIComponent(base)}`;
  return `/servers/${guildId}${base}`;
}

const MAIN_LINKS: NavItem[] = [
  { label: 'Vue d’ensemble', href: '/dashboard' },
  { label: 'Serveurs', href: '/servers' },
];

const MODULE_LINKS: NavItem[] = [
  { label: 'Modération', href: '/moderation', guildPage: true },
  { label: 'Automod', href: '/automod', guildPage: true },
  { label: 'Protection', href: '/protection', guildPage: true },
  { label: 'Sauvegardes', href: '/protection/backup', guildPage: true },
  { label: 'Tickets', href: '/tickets', guildPage: true },
  { label: 'Journaux', href: '/logs', guildPage: true },
  { label: 'Musique', href: '/music', guildPage: true },
  { label: 'Notifications', href: '/notifications', guildPage: true },
  { label: 'Niveaux', href: '/levels', guildPage: true },
  { label: 'Économie', href: '/economy', guildPage: true },
  { label: 'Giveaways', href: '/giveaways', guildPage: true },
  { label: 'Sondages', href: '/polls', guildPage: true },
  { label: 'Suggestions', href: '/suggestions', guildPage: true },
  { label: 'Starboard', href: '/starboard', guildPage: true },
  { label: 'Formulaires', href: '/forms', guildPage: true },
  { label: 'Mini-jeux', href: '/minigames', guildPage: true },
  { label: 'Clans', href: '/clans', guildPage: true },
  { label: 'Invitations', href: '/invites', guildPage: true },
  { label: 'Bienvenue', href: '/welcome', guildPage: true },
  { label: 'Autorôles', href: '/autoroles', guildPage: true },
  { label: 'Embeds', href: '/embeds', guildPage: true },
  { label: 'Paramètres', href: '/settings', guildPage: true },
];

const RESOURCE_LINKS: NavItem[] = [
  { label: 'Docs', href: '/docs' },
  { label: 'Support', href: '/soutien' },
];

export default function Sidebar({ user, isOpen, onClose, onLogout }: SidebarProps) {
  const pathname = usePathname();
  const isOwner = user?.isOwner ?? false;
  const guildId = pathname.match(/^\/servers\/([^/]+)/)?.[1] ?? null;
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (href: string, isGuildPage?: boolean) => {
    if (isGuildPage && !guildId) return false;
    if (href === '/servers') return pathname === '/servers';
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname === href || pathname.startsWith(href + '/');
  };

  const moduleIsActive = MODULE_LINKS.some((i) =>
    isActive(guildHref(guildId, i.href, !!i.guildPage), !!i.guildPage),
  );
  const [modulesOpen, setModulesOpen] = useState(!moduleIsActive);

  const renderLink = (item: NavItem) => {
    const href = guildHref(guildId, item.href, !!item.guildPage);
    const active = isActive(href, !!item.guildPage);
    return (
      <li key={item.href}>
        <Link
          href={href}
          onClick={onClose}
          className={active ? 'side__link side__link--active' : 'side__link'}
          aria-current={active ? 'page' : undefined}
        >
          {item.label}
        </Link>
      </li>
    );
  };

  const content = (
    <div className="side">
      <div className="side__head">
        <Link href="/" onClick={onClose} aria-label="pinguin boat, accueil">
          <Logo withText size={24} />
        </Link>
      </div>

      {guildId && (
        <div className="side__selector">
          <ServerSelector guildId={guildId} />
        </div>
      )}

      <nav className="side__nav" aria-label="navigation principale">
        <ul className="side__list">{MAIN_LINKS.map(renderLink)}</ul>

        <section className="side__group">
          <button
            type="button"
            className="side__group-head"
            aria-expanded={modulesOpen}
            onClick={() => setModulesOpen((v) => !v)}
          >
            <span className="label">Modules</span>
            <span
              aria-hidden="true"
              className="side__chev"
              style={{ transform: modulesOpen ? 'rotate(0deg)' : 'rotate(-90deg)' }}
            >
              ▾
            </span>
          </button>
          {modulesOpen && (
            <ul className="side__list">{MODULE_LINKS.map(renderLink)}</ul>
          )}
        </section>

        <ul className="side__list">{RESOURCE_LINKS.map(renderLink)}</ul>

        {isOwner && (
          <ul className="side__list">
            {renderLink({ label: 'Administration', href: '/owner' })}
          </ul>
        )}
      </nav>

      {user && (
        <div className="side__foot">
          <button
            type="button"
            className="side__user-button"
            aria-expanded={userMenuOpen}
            aria-label="Menu du compte"
            onClick={() => setUserMenuOpen((v) => !v)}
          >
            <Avatar src={getAvatarUrl(user) ?? undefined} name={user.username} size={28} />
            <span className="side__user">{user.username}</span>
            <span aria-hidden="true" className="side__chev">▾</span>
          </button>
          {userMenuOpen && (
            <div className="side__user-menu">
              <ThemeSelector
                isSupporter={Boolean(user.isDonor || user.isOwner)}
              />
              <Link href="/soutien" onClick={onClose} className="side__link">
                Support
              </Link>
              <button type="button" className="side__link" onClick={onLogout}>
                Déconnexion
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {isOpen && (
        <aside className="side-wrap side-wrap--desktop" aria-label="sidebar">
          {content}
        </aside>
      )}

      {isOpen && (
        <div className="side-wrap side-wrap--mobile">
          <button type="button" className="side-scrim" aria-label="Fermer le menu" onClick={onClose} />
          <aside className="side-wrap__panel" aria-label="sidebar">
            <button type="button" className="side__close" onClick={onClose} aria-label="Fermer le menu">
              ×
            </button>
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
