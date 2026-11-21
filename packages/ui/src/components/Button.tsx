'use client';
import React, { useSyncExternalStore } from 'react';
import { cn } from '../utils/cn';
import { getPreview, subscribePreview } from '../utils/preview';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
  children: React.ReactNode;
}

const base =
  'btn-ui inline-flex items-center justify-center gap-2 font-sans whitespace-nowrap select-none ' +
  'border transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed';

const sizes: Record<ButtonSize, string> = {
  sm: 'btn-ui--sm',
  md: 'btn-ui--md',
  lg: 'btn-ui--lg',
};

const variants: Record<ButtonVariant, string> = {
  primary: 'btn-ui--primary',
  secondary: 'btn-ui--secondary',
  ghost: 'btn-ui--ghost',
  danger: 'btn-ui--danger',
  success: 'btn-ui--success',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const preview = useSyncExternalStore(subscribePreview, getPreview, getPreview);
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading || preview}
      title={preview ? 'Désactivé en aperçu' : props.title}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      {loading && (
        <span
          aria-hidden="true"
          style={{
            width: '0.7rem',
            height: '0.7rem',
            border: '1px solid currentColor',
            borderTopColor: 'transparent',
            display: 'inline-block',
            animation: 'spin 0.7s linear infinite',
          }}
        />
      )}
      <span className="inline-flex items-center gap-2">{children}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </button>
  );
}
