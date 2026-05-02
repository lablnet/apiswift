import { useProjectStore, useHistoryStore, useEnvironmentStore } from '@apiswift/store';
import { getProjects, getProjectRequests, createProject, saveRequestToProject, getHistory, saveRequestToHistory } from '@apiswift/lib';

export function useImportExport() {
  const { setProjects } = useProjectStore();
  const { setHistory } = useHistoryStore();
  const { environments, setEnvironments } = useEnvironmentStore();

  const handleExport = async () => {
    try {
      const allProjects = await getProjects();
      const exportProjects = [];
      for (const p of allProjects) {
        const reqs = await getProjectRequests(p.id);
        exportProjects.push({ ...p, requests: reqs });
      }

      const allHistory = await getHistory();

      const exportData = {
        version: 1,
        projects: exportProjects,
        history: allHistory,
        environments: environments
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `apiswift-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export data.');
    }
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text) as any;

      if (data.environments && Array.isArray(data.environments)) {
        // Merge environments (simplistic overwrite or append)
        setEnvironments(data.environments);
      }

      if (data.projects && Array.isArray(data.projects)) {
        for (const p of data.projects) {
          await createProject(crypto.randomUUID(), p.name);
          // fetch projects to get new ID
          const latestProjects = await getProjects();
          const newProj = latestProjects.find(lp => lp.name === p.name);
          if (newProj && p.requests) {
            for (const r of p.requests) {
              await saveRequestToProject({ ...r, project_id: newProj.id });
            }
          }
        }
        setProjects(await getProjects());
      }

      if (data.history && Array.isArray(data.history)) {
        for (const h of data.history) {
          await saveRequestToHistory(h);
        }
        setHistory(await getHistory());
      }

      alert('Import successful!');
    } catch (error) {
      console.error('Import failed:', error);
      alert('Failed to import data. Invalid format.');
    }
  };

  const handleExportOpenApi = async (project: any, requests: any[]) => {
    try {
      const { convertToOpenApi } = await import('@apiswift/lib');
      const openapi = convertToOpenApi(project, requests);
      
      const blob = new Blob([JSON.stringify(openapi, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}-openapi.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('OpenAPI Export failed:', error);
      alert('Failed to export OpenAPI spec.');
    }
  };

  return { handleExport, handleImport, handleExportOpenApi };
}
