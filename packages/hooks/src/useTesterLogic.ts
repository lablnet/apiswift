import { useState } from 'react';
import { useRequestStore, useEnvironmentStore, useHistoryStore, useSettingsStore } from '@apiswift/store';
import { executeRequest, saveRequestToHistory, getHistory } from '@apiswift/lib';

export function useTesterLogic() {
  const { activeRequest, setActiveRequest, setActiveResponse } = useRequestStore();
  const { environments, activeEnvironmentId, setActiveEnvironment } = useEnvironmentStore();
  const { setHistory } = useHistoryStore();
  const [loading, setLoading] = useState(false);

  const activeEnv = environments.find(e => e.id === activeEnvironmentId) || null;

  const handleSend = async () => {
    if (!activeRequest.url) return;
    
    setLoading(true);
    setActiveResponse(null);
    
    try {
      // Save to history before execution so it's recorded even if network fails
      const reqToSave = { ...activeRequest, timestamp: Date.now(), id: crypto.randomUUID() };
      await saveRequestToHistory(reqToSave);
      
      // Update history list in store
      const newHistory = await getHistory();
      setHistory(newHistory);

      // Execute
      const { timeout } = useSettingsStore.getState();
      const response = await executeRequest(activeRequest, activeEnv, timeout);
      setActiveResponse(response);
    } catch (error) {
      console.error('Request failed:', error);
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
