import { NavLink } from 'react-router-dom';
import { Play, FileText, BarChart3, Settings } from 'lucide-react';

const sections = [
  { name: 'Task Simulator', href: '/', icon: Play },
  { name: 'Routing Logs', href: '/logs', icon: FileText },
  { name: 'Insights', href: '/insights', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside style={{ width: 256, overflow: 'hidden' }} className="fixed inset-y-0 left-0 sidebar" aria-label="Sidebar">
      <div style={{ height: '100%' }} className="flex flex-col p-4">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div style={{ width: 40, height: 40 }} className="rounded-lg bg-gray-100 flex items-center justify-center">
            <svg role="img" aria-label="Wave logo" width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="s1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              <rect width="32" height="32" rx="6" fill="url(#s1)" />
              <path d="M4 20c4-4 6-6 12-6s8 2 12 6" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M4 16c4-3 6-4 12-4s8 1 12 4" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>OrchestratorCore</div>
            <div style={{ fontSize: 12, color: '#6b7280' }}>v3</div>
          </div>
        </div>

        <nav className="flex-1">
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.name}>
                  <NavLink
                    to={s.href}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all ${isActive ? 'bg-gray-100 text-primary-600' : 'text-gray-700'}`
                    }
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 8, color: 'inherit', textDecoration: 'none' }}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{s.name}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div style={{ fontSize: 12, color: '#6b7280', paddingTop: 12 }}>Environment: <span style={{ fontWeight: 600, color: 'var(--text)' }}>Development</span></div>
      </div>
    </aside>
  );
};
