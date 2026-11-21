'use client';
import React from 'react';
import { cn } from '../utils/cn';
import { useCountUp } from '../hooks/useCountUp';

interface KPICardProps {
  icon?: React.ReactNode;
  label: string;
  value: string | number | React.ReactNode;
  trend?: {
    direction: 'up' | 'down';
    value: string;
  };
  className?: string;
}

export function KPICard({ icon, label, value, trend, className }: KPICardProps) {
  const animatedValue = useCountUp(typeof value === 'number' ? value : 0, 700);

  return (
    <div className={cn('kpi', className)}>
      <div className="kpi__head">
        <span className="kpi__label">{label}</span>
        {icon && <span aria-hidden="true" className="kpi__icon">{icon}</span>}
      </div>
      <div className="kpi__value">
        {typeof value === 'number' ? animatedValue.toLocaleString('fr-FR') : value}
      </div>
      {trend && (
        <div className="kpi__trend">
          {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
        </div>
      )}
    </div>
  );
}
