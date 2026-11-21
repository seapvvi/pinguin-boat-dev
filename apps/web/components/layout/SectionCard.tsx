'use client';
import React, { useState } from 'react';
import { Toggle } from '@pinguin/ui';

interface SectionCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  accent?: string;
  headerAction?: React.ReactNode;
  expandable?: boolean;
  defaultExpanded?: boolean;
  isActive?: boolean;
  children: React.ReactNode;
  /** Kept for compatibility with existing call sites — decorative glyphs are gone. */
  glyph?: string;
}

export function SectionCard({
  title,
  description,
  icon,
  accent,
  headerAction,
  expandable = false,
  defaultExpanded = true,
  isActive,
  children,
}: SectionCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [justEnabled, setJustEnabled] = useState(false);

  const handleToggleChange = (checked: boolean) => {
    if (!checked) return;
    setJustEnabled(true);
    setTimeout(() => setJustEnabled(false), 1800);
  };

  return (
    <section
      className="panel panel--flush"
      style={accent ? { borderLeft: `2px solid ${accent}` } : undefined}
    >
      <div className="panel__head">
        <div className="panel__head-main">
          {icon && (
            <span aria-hidden="true" className="panel__icon">
              {icon}
            </span>
          )}
          <div className="panel__head-text">
            <h2 className="panel__title">{title}</h2>
            {description && <p className="caption">{description}</p>}
          </div>
          {isActive && <span className="tag tag--live">on</span>}
          {justEnabled && <span className="tag tag--ink">set</span>}
        </div>

        <div className="panel__head-actions">
          {headerAction && React.isValidElement<{ checked: boolean; onChange: (v: boolean) => void }>(headerAction) && headerAction.type === Toggle
            ? React.cloneElement(headerAction, {
                onChange: (checked: boolean) => {
                  handleToggleChange(checked);
                  headerAction.props.onChange?.(checked);
                },
              })
            : headerAction}

          {expandable && (
            <button
              type="button"
              className="btn btn--icon"
              aria-expanded={expanded}
              aria-label={expanded ? 'Réduire' : 'Développer'}
              onClick={() => setExpanded((v) => !v)}
            >
              <span
                aria-hidden="true"
                className="panel__chev"
                style={{ transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)' }}
              >
                ▾
              </span>
            </button>
          )}
        </div>
      </div>

      {(!expandable || expanded) && <div className="panel__body">{children}</div>}
    </section>
  );
}
