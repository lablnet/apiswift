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

  // Handle Authentication
  if (request.authType === 'bearer' && request.bearerToken) {
    headers['Authorization'] = `Bearer ${request.bearerToken}`;
  } else if (request.authType === 'basic' && (request.basicUser || request.basicPass)) {
    const encoded = btoa(`${request.basicUser}:${request.basicPass}`);
    headers['Authorization'] = `Basic ${encoded}`;
  }

  // Construct URL with Params
  let finalUrl = request.url;
  try {
    const urlObj = new URL(finalUrl.startsWith('http') ? finalUrl : `http://${finalUrl}`);
    request.params.forEach(p => {
      if (p.enabled && p.key) {
        urlObj.searchParams.append(p.key, p.value);
      }
    });
    finalUrl = urlObj.toString();
  } catch (e) {
    // If URL is completely invalid, we just pass the original string
  }

  try {
    const response: AxiosResponse = await axios({
      method: request.method,
      url: finalUrl,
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
