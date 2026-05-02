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
        <RequestPanel />
        <RequestParams />
        
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex flex-1 border-b border-border min-h-0">
            <div className="flex-1 border-r border-border overflow-hidden flex flex-col">
              <RequestHeaders />
            </div>
            <div className="flex-1 overflow-hidden flex flex-col">
              <RequestBody />
            </div>
          </div>
          
          <div className="h-[35%] bg-surface/10 overflow-hidden flex flex-col">
            <ResponsePanel />
          </div>
        </div>
      </div>
      <CodeSnippets />
    </div>
  );
}
