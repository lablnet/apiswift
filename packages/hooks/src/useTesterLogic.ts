import { useState } from 'react';
import { useRequestStore, useEnvironmentStore, useHistoryStore } from '@apiswift/store';
import { executeRequest, saveRequestToHistory, getHistory } from '@apiswift/lib';

export function useTesterLogic() {
  const { activeRequest, setActiveRequest, setActiveResponse } = useRequestStore();
  const { environments, activeEnvironmentId, setActiveEnvironment } = useEnvironmentStore();
  const { setHistory } = useHistoryStore();
  const [loading, setLoading] = useState(false);

  const activeEnv = environments.find(e => e.id === activeEnvironmentId) || null;

  const handleSend = async () => {
    setLoading(true);
    setActiveResponse(null);
    
    const reqToSave = { ...activeRequest, timestamp: Date.now(), id: crypto.randomUUID() };
    
    try {
      const response = await executeRequest(activeRequest, activeEnv);
      setActiveResponse(response);
      
      await saveRequestToHistory(reqToSave);
      
      const newHistory = await getHistory();
      setHistory(newHistory);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    activeRequest,
    setActiveRequest,
    environments,
    activeEnvironmentId,
    setActiveEnvironment,
    loading,
    handleSend
  };
}
