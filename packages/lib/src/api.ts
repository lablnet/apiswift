import axios from 'axios';
import type { AxiosResponse, AxiosError } from 'axios';
import type { ApiRequest, ApiResponse } from '@apiswift/store';

export const executeRequest = async (request: ApiRequest): Promise<ApiResponse> => {
  const startTime = performance.now();
  
  // Prepare headers
  const headers: Record<string, string> = {};
  request.headers.forEach((h: any) => {
    if (h.enabled && h.key) {
      headers[h.key] = h.value;
    }
  });

  try {
    const response: AxiosResponse = await axios({
      method: request.method,
      url: request.url,
      headers,
      data: request.method !== 'GET' ? request.body : undefined,
      validateStatus: () => true, // resolve all statuses to show in UI
    });

    const timeMs = Math.round(performance.now() - startTime);

    return {
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      headers: response.headers as Record<string, string>,
      timeMs
    };
  } catch (error) {
    const timeMs = Math.round(performance.now() - startTime);
    const err = error as AxiosError;
    
    return {
      status: err.response?.status || 0,
      statusText: err.message || 'Error',
      data: err.response?.data || null,
      headers: (err.response?.headers as Record<string, string>) || {},
      timeMs
    };
  }
};
