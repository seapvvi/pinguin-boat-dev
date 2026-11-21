'use client';
import React from 'react';
import { cn } from '../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  hover?: boolean;
  style?: React.CSSProperties;
}

export function Card({ children, className, padding = true, hover = false, style }: CardProps) {
  return (
    <div
      className={cn(
        'card',
        !padding && 'card--flush',
        hover && 'card--hover',
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}
