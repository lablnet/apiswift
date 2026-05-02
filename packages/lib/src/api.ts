import axios from 'axios';
import type { AxiosResponse, AxiosError } from 'axios';
import type { ApiRequest, ApiResponse, Environment } from '@apiswift/store';
import { replaceVariables } from '@apiswift/store';

export const executeRequest = async (
  request: ApiRequest, 
  env: Environment | null = null,
  timeout: number = 30000
): Promise<ApiResponse> => {
  const startTime = performance.now();
  
  // Replace variables in core fields
  const parsedUrl = replaceVariables(request.url, env);
  const parsedBody = typeof request.body === 'string' ? replaceVariables(request.body, env) : request.body;
  const parsedBearer = replaceVariables(request.bearerToken, env);
  const parsedUser = replaceVariables(request.basicUser, env);
  const parsedPass = replaceVariables(request.basicPass, env);

  // Prepare headers
  const headers: Record<string, string> = {};
  
  if (request.headerType === 'raw' && request.rawHeaders) {
    const lines = request.rawHeaders.split('\n');
    lines.forEach(line => {
      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length > 0) {
        headers[key.trim()] = valueParts.join(':').trim();
      }
    });
  } else {
    request.headers.forEach((h: any) => {
      if (h.enabled && h.key) {
        headers[replaceVariables(h.key, env)] = replaceVariables(h.value, env);
      }
    });
  }

  // Handle Authentication
  if (request.authType === 'bearer' && parsedBearer) {
    headers['Authorization'] = `Bearer ${parsedBearer}`;
  } else if (request.authType === 'basic' && (parsedUser || parsedPass)) {
    const encoded = btoa(`${parsedUser}:${parsedPass}`);
    headers['Authorization'] = `Basic ${encoded}`;
  }

  // Construct URL with Params
  let finalUrl = parsedUrl;
  try {
    const urlObj = new URL(finalUrl.startsWith('http') ? finalUrl : `http://${finalUrl}`);
    request.params.forEach(p => {
      if (p.enabled && p.key) {
        urlObj.searchParams.append(replaceVariables(p.key, env), replaceVariables(p.value, env));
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
      data: request.method !== 'GET' ? parsedBody : undefined,
      timeout,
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
