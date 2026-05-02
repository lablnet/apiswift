import { useState } from 'react';
import { useHistoryStore, useProjectStore, useRequestStore } from '@apiswift/store';
import { createProject, saveRequestToProject } from '@apiswift/lib';

export function Sidebar() {
  const [tab, setTab] = useState<'HISTORY' | 'PROJECTS'>('HISTORY');
  const { history } = useHistoryStore();
  const { projects, activeProjectRequests, activeProjectId, setActiveProject } = useProjectStore();
  const { setActiveRequest, activeRequest } = useRequestStore();

  const handleCreateProject = async () => {
    const name = prompt("Project Name:");
    if (name) {
      await createProject(crypto.randomUUID(), name);
      // reload handled in parent or via store effect later, simplistic here
      window.location.reload(); 
    }
  };

  const handleSaveToProject = async () => {
    if (!activeProjectId) {
      alert('Please select a project first!');
      return;
    }
    const name = prompt("Request Name:");
    if (name) {
      await saveRequestToProject({
        ...activeRequest,
        project_id: activeProjectId,
        name
      });
      window.location.reload();
    }
  };

  return (
    <div className="w-64 border-r border-border bg-surface/30 flex flex-col h-full">
      <div className="flex border-b border-border">
        <button 
          onClick={() => setTab('HISTORY')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab === 'HISTORY' ? 'border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'}`}
        >
          HISTORY
        </button>
        <button 
          onClick={() => setTab('PROJECTS')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab === 'PROJECTS' ? 'border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'}`}
        >
          PROJECTS
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-2">
        {tab === 'HISTORY' && (
          history.length === 0 ? (
            <p className="text-sm text-textMuted text-center mt-4">NO SAVED DATA</p>
          ) : (
            history.map(item => (
              <div 
                key={item.id} 
                className="p-2 rounded hover:bg-surface cursor-pointer text-sm transition-colors"
                onClick={() => setActiveRequest(item)}
              >
                <div className="flex items-center gap-2">
                  <span className={`font-bold ${
                    item.method === 'GET' ? 'text-green-500' :
                    item.method === 'POST' ? 'text-blue-500' :
                    item.method === 'PUT' ? 'text-orange-500' :
                    item.method === 'DELETE' ? 'text-red-500' : 'text-purple-500'
                  }`}>{item.method}</span>
                  <span className="truncate text-textMuted">{item.url || 'Unnamed'}</span>
                </div>
              </div>
            ))
          )
        )}

        {tab === 'PROJECTS' && (
          <div className="flex flex-col h-full">
            <button onClick={handleCreateProject} className="w-full text-xs bg-surface border border-border py-2 rounded text-textMuted hover:text-text mb-4">
              + New Project
            </button>
            <select 
              value={activeProjectId || ''} 
              onChange={e => setActiveProject(e.target.value)}
              className="w-full bg-surface border border-border text-sm p-2 rounded mb-4"
            >
              <option value="">-- Select Project --</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            
            {activeProjectId && (
               <button onClick={handleSaveToProject} className="w-full text-xs bg-primary-600/20 text-primary-500 border border-primary-500/50 py-2 rounded mb-4">
                 + Save current request here
               </button>
            )}

            <div className="flex-1 overflow-y-auto space-y-1">
              {activeProjectRequests.map(req => (
                 <div 
                  key={req.id} 
                  className="p-2 rounded hover:bg-surface cursor-pointer text-sm transition-colors"
                  onClick={() => setActiveRequest(req)}
                >
                  <div className="font-semibold text-text truncate">{req.name}</div>
                  <div className="flex items-center gap-2 mt-1 opacity-80">
                    <span className="text-xs font-bold text-primary-400">{req.method}</span>
                    <span className="text-xs truncate text-textMuted">{req.url || 'Unnamed'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
