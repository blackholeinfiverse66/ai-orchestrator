import { useEffect, useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';

const STORAGE_KEY = 'oc_settings_v1';

export const Topbar = () => {
  const [q, setQ] = useState('');
  const [env, setEnv] = useState('Development');
  const [version, setVersion] = useState('3.0.0');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.envName) setEnv(s.envName);
        if (s.version) setVersion(s.version);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        const theme = s.theme || 'light';
        setIsDark(theme === 'dark');
        if (theme === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      }
    } catch {}
  }, []);

  return (
    <header className="sticky top-0 z-40 glass-topbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="px-2 py-1 rounded-md glass-badge text-sm font-medium">{env}</div>
            <div className="w-2 h-2 rounded-full bg-emerald-400" title="Health" />
            <div className="text-xs text-gray-500">v{version}</div>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-2xl mx-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search trace IDs, logs, connectors..."
                className="input pl-10"
              />
            </div>
            <button className="btn-secondary" title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-500">Dark</div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={isDark}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setIsDark(checked);
                  if (checked) document.documentElement.classList.add('dark');
                  else document.documentElement.classList.remove('dark');

                  try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    const s = raw ? JSON.parse(raw) : {};
                    s.theme = checked ? 'dark' : 'light';
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
                  } catch {}
                }}
              />
              <div className="w-10 h-5 bg-gray-200 rounded-full peer-checked:bg-primary-600"></div>
            </label>
          </div>
        </div>
      </div>
    </header>
  );
};
