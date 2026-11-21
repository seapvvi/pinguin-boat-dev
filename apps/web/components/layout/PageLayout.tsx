'use client';
import React from 'react';

interface PageLayoutProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** Kept for compatibility with existing call sites — no longer rendered. */
  eyebrow?: string;
  glyph?: string;
}

export function PageLayout({ title, description, actions, children }: PageLayoutProps) {
  return (
    <div className="w-full">
      <div className="page-head">
        <div>
          <h1 className="page-head__title">{title}</h1>
          {description && <p className="page-head__lead">{description}</p>}
        </div>
        {actions && <div className="page-head__actions">{actions}</div>}
      </div>

      <div className="stack">{children}</div>
    </div>
  );
}
