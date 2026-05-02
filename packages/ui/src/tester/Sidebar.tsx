import { useProjectManager, useImportExport } from '@apiswift/hooks';
import { useNavigate } from 'react-router-dom';
import {
  Trash2,
  History,
  Settings,
  Download,
  Upload,
  ChevronRight,
  Plus,
  FolderOpen,
  BookOpen
} from 'lucide-react';
import { Button } from '../components/Button';

export function Sidebar() {
  const {
    projects,
    activeProjectId,
    setActiveProject,
    activeProjectRequests,
    history,
    handleCreateProject,
    handleDeleteProject,
    handleLoadRequest,
  } = useProjectManager();

  const { handleExport, handleImport, handleExportOpenApi } = useImportExport();
  const navigate = useNavigate();

  return (
    <div className="w-72 border-r border-border bg-surface/30 flex flex-col h-full overflow-hidden select-none">
      <div className="p-6 border-b border-border bg-background/50 backdrop-blur-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 p-0.5 shadow-lg shadow-primary-500/20">
            <div className="w-full h-full bg-background rounded-[10px] flex items-center justify-center overflow-hidden border border-border/50">
              <img src="/logo.png" alt="APISwift" className="w-7 h-7 object-contain" />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-bold text-text">APISwift</h1>
            <p className="text-[9px] font-bold text-textMuted uppercase tracking-widest">Ultimate API Client</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            className="flex-1"
          >
            <Download className="w-3 h-3" />
            Export
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.json';
              input.onchange = (e: any) => {
                const file = e.target.files?.[0];
                if (file) handleImport(file);
              };
              input.click();
            }}
            className="flex-1"
          >
            <Upload className="w-3 h-3" />
            Import
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
        {/* Projects Section */}
        <div>
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-3.5 h-3.5 text-primary-500" />
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest">Projects</span>
            </div>
            <button
              onClick={handleCreateProject}
              className="p-1 hover:bg-primary-500/10 rounded-full text-primary-500 transition-all"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1">
            {projects.map((p) => (
              <div key={p.id} className="group">
                <div
                  onClick={() => setActiveProject(p.id)}
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${activeProjectId === p.id
                      ? 'bg-primary-500/10 text-primary-500'
                      : 'text-textSecondary hover:bg-surface'
                    }`}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <ChevronRight className={`w-3 h-3 transition-transform ${activeProjectId === p.id ? 'rotate-90' : ''}`} />
                    <span className="text-xs font-medium truncate">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {activeProjectId === p.id && (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleExportOpenApi(p, activeProjectRequests); }}
                        className="p-1 hover:bg-primary-500/10 text-primary-500 rounded transition-all"
                        title="Export as OpenAPI (Swagger)"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteProject(p.id); }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/10 hover:text-red-500 rounded transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {activeProjectId === p.id && (
                  <div className="ml-6 mt-1 space-y-1 border-l border-border pl-2 mb-2 animate-in slide-in-from-left-2 duration-200">
                    {activeProjectRequests.map((req) => (
                      <div
                        key={req.id}
                        onClick={() => handleLoadRequest(req)}
                        className="p-2 text-[11px] text-textMuted hover:text-text hover:bg-surface rounded-md cursor-pointer truncate flex items-center gap-2"
                      >
                        <span className={`text-[8px] font-bold px-1 rounded min-w-[32px] text-center ${req.method === 'GET' ? 'bg-green-500/10 text-green-500' :
                            req.method === 'POST' ? 'bg-blue-500/10 text-blue-500' :
                              'bg-yellow-500/10 text-yellow-500'
                          }`}>{req.method}</span>
                        <span className="truncate">{req.name}</span>
                      </div>
                    ))}
                    {activeProjectRequests.length === 0 && (
                      <p className="p-2 text-[10px] text-textMuted italic">No requests saved.</p>
                    )}
                  </div>
                )}
              </div>
            ))}
            {projects.length === 0 && (
              <p className="text-center py-4 text-[11px] text-textMuted italic bg-surface/20 rounded-xl border border-dashed border-border mx-2">
                No projects yet.
              </p>
            )}
          </div>
        </div>

        {/* History Section */}
        <div>
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2">
              <History className="w-3.5 h-3.5 text-primary-500" />
              <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest">History</span>
            </div>
          </div>

          <div className="space-y-1 px-2">
            {history.map((h: any) => (
              <div
                key={h.id}
                onClick={() => handleLoadRequest(h)}
                className="flex flex-col p-2 rounded-lg cursor-pointer hover:bg-surface text-textSecondary border border-transparent hover:border-border transition-all"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[9px] font-bold px-1 rounded ${h.method === 'GET' ? 'bg-green-500/10 text-green-500' :
                      h.method === 'POST' ? 'bg-blue-500/10 text-blue-500' :
                        'bg-yellow-500/10 text-yellow-500'
                    }`}>{h.method}</span>
                  <span className="text-[11px] font-medium truncate">{h.url || 'No URL'}</span>
                </div>
                <div className="flex justify-between items-center opacity-50">
                  <span className="text-[9px] text-textMuted">{new Date(h.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
            {history.length === 0 && (
              <p className="text-center py-4 text-[11px] text-textMuted italic bg-surface/20 rounded-xl border border-dashed border-border">
                History is empty.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border bg-background flex items-center justify-between">
        <button 
          onClick={() => navigate('/settings')}
          className="p-2 text-textMuted hover:text-text hover:bg-surface rounded-lg transition-all"
        >
          <Settings className="w-4 h-4" />
        </button>
        <span className="text-[10px] font-bold text-textMuted uppercase tracking-widest">v1.0.0</span>
      </div>
    </div>
  );
}
