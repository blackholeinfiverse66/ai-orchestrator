import { useEffect, useState } from "react";
import { Check, Settings as Cog, User, Clock } from 'lucide-react';

type SettingsState = {
  envName: string;
  version: string;
  theme: "light" | "dark";
  autoRefresh: boolean;
  glassyUI: boolean;
};

const STORAGE_KEY = "oc_settings_v1";

const defaultSettings: SettingsState = {
  envName: "local",
  version: "v0.0.0",
  theme: "light",
  autoRefresh: true,
  glassyUI: true,
};

function loadSettings(): SettingsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw) as Partial<SettingsState>;
    return { ...defaultSettings, ...parsed };
  } catch (e) {
    return defaultSettings;
  }
}

function saveSettings(s: SettingsState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsState>(loadSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyTheme(settings.theme);
    applyGlassy(settings.glassyUI);
  }, []);

  function applyTheme(theme: SettingsState["theme"]) {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }

  function applyGlassy(enabled: boolean) {
    const root = document.documentElement;
    if (enabled) {
      root.classList.add("ui-glass");
    } else {
      root.classList.remove("ui-glass");
    }
  }

  function onChange<K extends keyof SettingsState>(key: K, value: SettingsState[K]) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  function handleSave() {
    saveSettings(settings);
    applyTheme(settings.theme);
    applyGlassy(settings.glassyUI);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  function handleReset() {
    setSettings(defaultSettings);
    saveSettings(defaultSettings);
    applyTheme(defaultSettings.theme);
    applyGlassy(defaultSettings.glassyUI);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="p-6 max-w-4xl page-section">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Configure environment, appearance, and runtime options for OrchestratorCore.</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Storage: Local</div>
          <div className="text-xs text-gray-400">Changes persist to localStorage</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="card card-focus-accent">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Cog className="w-4 h-4 text-gray-500" />
              <h3 className="section-title">Environment</h3>
            </div>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Environment Name</label>
                <input
                  className="input"
                  value={settings.envName}
                  onChange={(e) => onChange("envName", e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-2">A friendly name shown in the topbar.</p>
              </div>
              <div>
                <label className="label">Version</label>
                <input
                  className="input"
                  value={settings.version}
                  onChange={(e) => onChange("version", e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-2">Application version shown in the topbar.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card card-focus-accent">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <h3 className="section-title">Behavior & Appearance</h3>
            </div>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Theme</label>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => onChange("theme", "light")}
                    className={`px-3 py-1 rounded ${settings.theme === "light" ? "btn-secondary" : "btn"}`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => onChange("theme", "dark")}
                    className={`px-3 py-1 rounded ${settings.theme === "dark" ? "btn-primary" : "btn"}`}
                  >
                    Dark
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">Toggle site theme. Save to persist.</p>
              </div>

              <div>
                <label className="label">Auto-refresh routing logs</label>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-sm text-gray-600">When enabled, logs auto-refresh every 5 seconds.</p>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.autoRefresh}
                      onChange={(e) => onChange("autoRefresh", e.target.checked)}
                      className="mr-2"
                    />
                  </label>
                </div>
                <div className="mt-4">
                  <label className="label">Glassy UI</label>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-gray-600">Enable glassmorphism on topbar and cards.</p>
                    <label className="inline-flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.glassyUI}
                        onChange={(e) => onChange("glassyUI", e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button onClick={handleReset} className="btn-secondary">Reset</button>
          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            <Check className="w-4 h-4" />
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

