import { useThemeStore, useHistoryStore, useProjectStore } from '@apiswift/store';
import { 
  Settings as SettingsIcon, 
  Trash2, 
  Moon, 
  Sun, 
  Database, 
  Layers, 
  Shield, 
  RefreshCw,
  HardDrive
} from 'lucide-react';
import { Button, Input } from '@apiswift/ui';

export default function Settings() {
  const { isDark, toggleTheme } = useThemeStore();
  const { setHistory } = useHistoryStore();
  const { setProjects } = useProjectStore();

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      setHistory([]);
      setProjects([]);
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 rounded-2xl bg-primary-500/10 text-primary-500 border border-primary-500/20 shadow-lg shadow-primary-500/5">
          <SettingsIcon className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
          <p className="text-textMuted font-medium">Manage your workspace preferences and data</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-500/10 text-primary-500 font-bold text-sm transition-all border border-primary-500/20">
            <Layers className="w-4 h-4" />
            General
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-textMuted font-bold text-sm hover:bg-surface hover:text-text transition-all border border-transparent">
            <Moon className="w-4 h-4" />
            Appearance
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-textMuted font-bold text-sm hover:bg-surface hover:text-text transition-all border border-transparent">
            <Shield className="w-4 h-4" />
            Security
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-textMuted font-bold text-sm hover:bg-surface hover:text-text transition-all border border-transparent">
            <Database className="w-4 h-4" />
            Data & Privacy
          </button>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-8">
          {/* General Section */}
          <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-border bg-surface/50">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-primary-500" />
                Workspace Configuration
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-textMuted uppercase tracking-widest ml-1">Default Request Timeout (ms)</label>
                <Input type="number" defaultValue={30000} placeholder="30000" />
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border">
                <div>
                  <h3 className="text-sm font-bold text-white">Auto-save Requests</h3>
                  <p className="text-[11px] text-textMuted mt-1">Automatically save history after every request</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-primary-500 focus:ring-primary-500 accent-primary-500" />
              </div>
            </div>
          </section>

          {/* Appearance Section */}
          <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-border bg-surface/50">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                {isDark ? <Moon className="w-4 h-4 text-primary-500" /> : <Sun className="w-4 h-4 text-primary-500" />}
                Theme & Interface
              </h2>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-yellow-500/10 text-yellow-500'}`}>
                    {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{isDark ? 'Dark Mode' : 'Light Mode'}</h3>
                    <p className="text-[11px] text-textMuted mt-1">Switch between light and dark themes</p>
                  </div>
                </div>
                <Button variant="secondary" onClick={toggleTheme}>
                  Switch to {isDark ? 'Light' : 'Dark'}
                </Button>
              </div>
            </div>
          </section>

          {/* Data Section */}
          <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-border bg-surface/50">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-primary-500" />
                Data Management
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-red-500">Clear All Workspace Data</h3>
                  <p className="text-[11px] text-red-500/60 mt-1">Reset everything to factory settings</p>
                </div>
                <Button variant="danger" onClick={handleClearData}>
                  <Trash2 className="w-4 h-4" />
                  Wipe Data
                </Button>
              </div>
            </div>
          </section>

          <div className="text-center py-10 opacity-30">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-border to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-bold text-textMuted uppercase tracking-[0.5em]">APISwift v1.0.0 Stable</p>
          </div>
        </div>
      </div>
    </div>
  );
}
