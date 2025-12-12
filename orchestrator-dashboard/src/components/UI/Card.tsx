import type { ReactNode } from 'react';

interface CardProps {
  children?: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`rounded-lg shadow-sm border ${className}`} style={{ backgroundColor: 'var(--card)' }}>
      {children}
    </div>
  );
};
