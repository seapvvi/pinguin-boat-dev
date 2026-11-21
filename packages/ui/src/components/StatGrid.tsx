import React from 'react';
import { cn } from '../utils/cn';

interface StatGridProps {
  children: React.ReactNode;
  className?: string;
}

/** Single row of KPIs, without boxes or extra borders. */
export function StatGrid({ children, className }: StatGridProps) {
  return <div className={cn('kpi-row', className)}>{children}</div>;
}
