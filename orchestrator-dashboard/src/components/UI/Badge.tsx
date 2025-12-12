import type { ReactNode } from 'react';

export const Badge = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
    {children}
  </span>
);
