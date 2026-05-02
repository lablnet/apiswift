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
        {/* Top bar */}
        <RequestPanel />
        
        {/* Middle collapsible params */}
        <RequestParams />

        {/* Bottom split view: Request Details and Response */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {/* Editor Split View (Headers | Body) */}
          <div className="flex flex-1 min-h-[30vh] border-b border-border relative overflow-hidden">
             <RequestHeaders />
             <RequestBody />
          </div>
          
          {/* Response Panel */}
          <ResponsePanel />
        </div>
      </div>
      <CodeSnippets />
    </div>
  );
}
