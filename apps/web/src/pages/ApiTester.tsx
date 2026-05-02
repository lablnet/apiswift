import { useEffect, useState } from 'react';
import { useHistoryStore, useProjectStore, useSettingsStore } from '@apiswift/store';
import { initDb, getHistory, getProjects, getProjectRequests } from '@apiswift/lib';
import { 
  Sidebar, 
  RequestPanel, 
  RequestParams, 
  RequestHeaders, 
  RequestBody, 
  ResponsePanel, 
  CodeSnippets 
} from '@apiswift/ui';
import { Menu, X, Maximize2, Minimize2 } from 'lucide-react';

export default function ApiTester() {
  const { setHistory } = useHistoryStore();
  const { setProjects, activeProjectId, setActiveProjectRequests } = useProjectStore();
  const { showNavigation, setShowNavigation } = useSettingsStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    initDb().then(async () => {
      const hist = await getHistory();
      setHistory(hist);
      const projs = await getProjects();
      setProjects(projs);
    });
  }, [setHistory, setProjects]);

  useEffect(() => {
    if (activeProjectId) {
      getProjectRequests(activeProjectId as string).then(setActiveProjectRequests);
      // Auto close sidebar on mobile when a project is selected
      if (window.innerWidth < 768) setIsSidebarOpen(false);
    }
  }, [activeProjectId, setActiveProjectRequests]);

  return (
    <div className={`flex bg-background relative overflow-hidden flex-col md:flex-row ${showNavigation ? 'h-screen md:h-[calc(100vh-4rem)]' : 'h-screen'}`}>
      {/* Navigation Toggle (Zen Mode) */}
      <button 
        onClick={() => setShowNavigation(!showNavigation)}
        className="hidden md:flex fixed top-4 right-4 z-[60] p-2 rounded-lg bg-surface/50 border border-border text-textMuted hover:text-text hover:bg-surface transition-all backdrop-blur-md shadow-lg"
        title={showNavigation ? "Hide Navigation" : "Show Navigation"}
      >
        {showNavigation ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
      </button>

      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary-600 text-white shadow-2xl shadow-primary-500/40 active:scale-90 transition-all"
      >
        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar Overlay for Mobile */}
      <div className={`
        fixed inset-0 z-40 md:relative md:z-0 md:block transition-all duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
        <div className="relative w-72 h-full bg-surface shadow-2xl md:shadow-none">
          <Sidebar />
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden h-full">
        {/* Top bar: Method + URL */}
        <RequestPanel />
        
        {/* Scrollable area for Params, Headers, Body */}
        <div className="flex-1 overflow-y-auto flex flex-col min-h-0 custom-scrollbar">
          <RequestParams />
          
          <div className="flex flex-col lg:flex-row flex-1 lg:min-h-[400px] border-b border-border">
            <div className="flex-1 border-b lg:border-b-0 lg:border-r border-border overflow-hidden flex flex-col min-h-[300px]">
              <RequestHeaders />
            </div>
            <div className="flex-1 overflow-hidden flex flex-col min-h-[300px]">
              <RequestBody />
            </div>
          </div>
          
          {/* Response area */}
          <div className="min-h-[40vh] bg-surface/5 flex flex-col">
            <ResponsePanel />
          </div>
        </div>
      </div>
      
      <div className="hidden xl:block">
        <CodeSnippets />
      </div>
    </div>
  );
}
