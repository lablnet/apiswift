import { useState } from 'react';
import { useThemeStore, useHistoryStore, useProjectStore, useSettingsStore } from '@apiswift/store';
import { 
  Settings as SettingsIcon, 
  Trash2, 
  Moon, 
  Sun, 
  Database, 
  Layers, 
  Shield, 
  RefreshCw,
  HardDrive,
  CheckCircle2
} from 'lucide-react';
import { Button, Input } from '@apiswift/ui';

type Tab = 'general' | 'appearance' | 'security' | 'data';

export default function Settings() {
  const { isDark, toggleTheme } = useThemeStore();
  const { setHistory } = useHistoryStore();
  const { setProjects } = useProjectStore();
  const { timeout, autoSave, showNavigation, updateTimeout, setAutoSave, setShowNavigation } = useSettingsStore();
  
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [saved, setSaved] = useState(false);

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      setHistory([]);
      setProjects([]);
      window.location.reload();
    }
  };

  const showSaveIndicator = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary-500/10 text-primary-500 border border-primary-500/20 shadow-lg shadow-primary-500/5">
            <SettingsIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-text tracking-tight">Settings</h1>
            <p className="text-textMuted font-medium">Manage your workspace preferences and data</p>
          </div>
        </div>
        
        {saved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-500 rounded-full border border-green-500/20 animate-in fade-in zoom-in duration-300">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Changes Saved</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-1 overflow-x-auto flex lg:flex-col pb-2 lg:pb-0 gap-2 lg:gap-1 no-scrollbar">
          <button 
            onClick={() => setActiveTab('general')}
            className={`flex-1 lg:flex-none shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs md:text-sm transition-all border ${
              activeTab === 'general' 
              ? 'bg-primary-500/10 text-primary-500 border-primary-500/20' 
              : 'text-textMuted hover:bg-surface hover:text-text border-transparent'
            }`}
          >
            <Layers className="w-4 h-4" />
            General
          </button>
          <button 
            onClick={() => setActiveTab('appearance')}
            className={`flex-1 lg:flex-none shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs md:text-sm transition-all border ${
              activeTab === 'appearance' 
              ? 'bg-primary-500/10 text-primary-500 border-primary-500/20' 
              : 'text-textMuted hover:bg-surface hover:text-text border-transparent'
            }`}
          >
            <Moon className="w-4 h-4" />
            Appearance
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`flex-1 lg:flex-none shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs md:text-sm transition-all border ${
              activeTab === 'security' 
              ? 'bg-primary-500/10 text-primary-500 border-primary-500/20' 
              : 'text-textMuted hover:bg-surface hover:text-text border-transparent'
            }`}
          >
            <Shield className="w-4 h-4" />
            Security
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            className={`flex-1 lg:flex-none shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs md:text-sm transition-all border ${
              activeTab === 'data' 
              ? 'bg-primary-500/10 text-primary-500 border-primary-500/20' 
              : 'text-textMuted hover:bg-surface hover:text-text border-transparent'
            }`}
          >
            <Database className="w-4 h-4" />
            Data
          </button>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-8 min-h-[500px]">
          {activeTab === 'general' && (
            <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="px-6 py-4 border-b border-border bg-surface/50">
                <h2 className="text-sm font-bold text-text uppercase tracking-widest flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-primary-500" />
                  Workspace Configuration
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-textMuted uppercase tracking-widest ml-1">Default Request Timeout (ms)</label>
                  <Input 
                    type="number" 
                    value={timeout} 
                    onChange={(e) => {
                      updateTimeout(parseInt(e.target.value) || 0);
                      showSaveIndicator();
                    }}
                    placeholder="30000" 
                  />
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border">
                  <div>
                    <h3 className="text-sm font-bold text-text">Auto-save Requests</h3>
                    <p className="text-[11px] text-textMuted mt-1">Automatically save history after every request</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={autoSave} 
                    onChange={(e) => {
                      setAutoSave(e.target.checked);
                      showSaveIndicator();
                    }}
                    className="w-5 h-5 rounded border-border text-primary-500 focus:ring-primary-500 accent-primary-500 cursor-pointer" 
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border">
                  <div>
                    <h3 className="text-sm font-bold text-text">Show Top Navigation Bar</h3>
                    <p className="text-[11px] text-textMuted mt-1">Show or hide the main application header</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={showNavigation} 
                    onChange={(e) => {
                      setShowNavigation(e.target.checked);
                      showSaveIndicator();
                    }}
                    className="w-5 h-5 rounded border-border text-primary-500 focus:ring-primary-500 accent-primary-500 cursor-pointer" 
                  />
                </div>
              </div>
            </section>
          )}

          {activeTab === 'appearance' && (
            <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="px-6 py-4 border-b border-border bg-surface/50">
                <h2 className="text-sm font-bold text-text uppercase tracking-widest flex items-center gap-2">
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
                      <h3 className="text-sm font-bold text-text">{isDark ? 'Dark Mode' : 'Light Mode'}</h3>
                      <p className="text-[11px] text-textMuted mt-1">Switch between light and dark themes</p>
                    </div>
                  </div>
                  <Button variant="secondary" onClick={toggleTheme}>
                    Switch to {isDark ? 'Light' : 'Dark'}
                  </Button>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'security' && (
            <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="px-6 py-4 border-b border-border bg-surface/50">
                <h2 className="text-sm font-bold text-text uppercase tracking-widest flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary-500" />
                  Security Settings
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-xs text-textMuted italic">No security configurations available in local-only mode.</p>
              </div>
            </section>
          )}

          {activeTab === 'data' && (
            <section className="bg-surface/30 border border-border rounded-2xl overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="px-6 py-4 border-b border-border bg-surface/50">
                <h2 className="text-sm font-bold text-text uppercase tracking-widest flex items-center gap-2">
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
          )}

          <div className="text-center py-10 opacity-30">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-border to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-bold text-textMuted uppercase tracking-[0.5em]">APISwift v1.0.0 Stable</p>
          </div>
        </div>
      </div>
    </div>
  );
}
