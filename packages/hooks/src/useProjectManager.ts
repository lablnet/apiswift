import { useProjectStore, useHistoryStore, useRequestStore } from '@apiswift/store';
import { createProject, getProjects, deleteProject, saveRequestToProject, getProjectRequests } from '@apiswift/lib';

export function useProjectManager() {
  const { projects, setProjects, activeProjectId, setActiveProject, activeProjectRequests, setActiveProjectRequests } = useProjectStore();
  const { history } = useHistoryStore();
  const { activeRequest, setActiveRequest } = useRequestStore();

  const handleCreateProject = async () => {
    const name = prompt('Enter project name:');
    if (!name) return;
    
    try {
      await createProject(crypto.randomUUID(), name);
      const updated = await getProjects();
      setProjects(updated);
    } catch (error) {
      alert('Failed to create project.');
      console.error(error);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id);
      if (activeProjectId == id) {
        setActiveProject(null);
        setActiveProjectRequests([]);
      }
      const updated = await getProjects();
      setProjects(updated);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveToProject = async (projectId: string) => {
    const name = prompt('Enter request name:');
    if (!name) return;
    
    try {
      await saveRequestToProject({ ...activeRequest, project_id: projectId, name });
      if (activeProjectId == projectId) {
        const reqs = await getProjectRequests(projectId);
        setActiveProjectRequests(reqs);
      }
    } catch (error) {
      alert('Failed to save request.');
      console.error(error);
    }
  };

  const handleLoadRequest = (req: any) => {
    setActiveRequest({
      id: req.id,
      url: req.url || '',
      method: req.method || 'GET',
      headers: req.headers || [],
      params: req.params || [],
      body: req.body || '',
      bodyType: req.bodyType || 'json',
      formBody: req.formBody || [],
      authType: req.authType || 'none',
      bearerToken: req.bearerToken || '',
      basicUser: req.basicUser || '',
      basicPass: req.basicPass || '',
      assertions: req.assertions || []
    });
  };

  return {
    projects,
    activeProjectId,
    setActiveProject,
    activeProjectRequests,
    history,
    handleCreateProject,
    handleDeleteProject,
    handleSaveToProject,
    handleLoadRequest
  };
}
