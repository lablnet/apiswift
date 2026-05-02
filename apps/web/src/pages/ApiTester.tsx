import { useEffect } from 'react';
import { useHistoryStore, useProjectStore } from '@apiswift/store';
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

export default function ApiTester() {
  const { setHistory } = useHistoryStore();
  const { setProjects, activeProjectId, setActiveProjectRequests } = useProjectStore();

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
    }
  }, [activeProjectId, setActiveProjectRequests]);

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background relative overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden h-full">
        {/* Top bar: Method + URL */}
        <RequestPanel />
        
        {/* Scrollable area for Params, Headers, Body */}
        <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
          <RequestParams />
          
          <div className="flex flex-1 min-h-[400px] border-b border-border">
            <div className="flex-1 border-r border-border overflow-hidden flex flex-col">
              <RequestHeaders />
            </div>
            <div className="flex-1 overflow-hidden flex flex-col">
              <RequestBody />
            </div>
          </div>
          
          {/* Response area - can be larger since it's the end of scroll or fixed */}
          <div className="min-h-[40vh] bg-surface/5 flex flex-col">
            <ResponsePanel />
          </div>
        </div>
      </div>
      <CodeSnippets />
    </div>
  );
}
