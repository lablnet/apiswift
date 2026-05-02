import { useEffect } from 'react';
import { useHistoryStore, useProjectStore } from '@apiswift/store';
import { initDb, getHistory, getProjects, getProjectRequests } from '@apiswift/lib';
import { Sidebar, RequestPanel, RequestTabs, ResponsePanel, CodeSnippets } from '@apiswift/ui';

export default function ApiTester() {
  const { setHistory } = useHistoryStore();
  const { setProjects, activeProjectId, setActiveProjectRequests } = useProjectStore();

  useEffect(() => {
    // Initialize DB and load history and projects
    initDb().then(() => {
      getHistory().then(setHistory);
      getProjects().then(setProjects);
    });
  }, []);

  // Effect to load requests when a project is selected
  useEffect(() => {
    if (activeProjectId) {
      getProjectRequests(activeProjectId).then(setActiveProjectRequests);
    } else {
      setActiveProjectRequests([]);
    }
  }, [activeProjectId]);

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-background relative">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <RequestPanel />
        <RequestTabs />
        <ResponsePanel />
      </div>
      <CodeSnippets />
    </div>
  );
}
