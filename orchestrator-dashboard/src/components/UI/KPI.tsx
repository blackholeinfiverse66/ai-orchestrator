import type { ReactNode } from 'react';
import { Sparkline } from './Sparkline';

interface KPIProps {
  icon?: ReactNode;
  title: string;
  value: string | number;
  delta?: number; // percent change, positive = increase
  sparklineData?: number[];
  className?: string;
}

export const KPI = ({ icon, title, value, delta, sparklineData, className = '' }: KPIProps) => {
  const deltaPositive = (delta ?? 0) >= 0;

  return (
    <div className={`p-4 rounded-lg shadow-sm border ${className}`} style={{ backgroundColor: 'var(--card)' }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <div className="flex items-center gap-3">
            <div className="text-2xl font-semibold text-gray-900">{value}</div>
            {icon && <div className="text-gray-400">{icon}</div>}
          </div>
        </div>
        <div className="text-right">
          <div className={`text-sm ${deltaPositive ? 'text-success-600' : 'text-error-600'}`}>
            {delta !== undefined ? `${deltaPositive ? '▲' : '▼'} ${Math.abs(delta).toFixed(1)}%` : null}
          </div>
        </div>
      </div>
      {sparklineData && sparklineData.length > 0 && (
        <div className="mt-3 h-8">
          <Sparkline data={sparklineData} />
        </div>
      )}
    </div>
  );
};
