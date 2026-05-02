import { useState } from 'react';
import { useRequestStore, useEnvironmentStore, replaceVariables } from '@apiswift/store';

export function CodeSnippets() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<'curl' | 'fetch' | 'axios'>('curl');
  
  const { activeRequest } = useRequestStore();
  const { environments, activeEnvironmentId } = useEnvironmentStore();
  
  if (!open) {
    return (
      <button 
        onClick={() => setOpen(true)}
        className="text-xs font-medium text-primary-500 hover:text-primary-400 absolute top-4 right-4 bg-surface px-3 py-1 rounded border border-border z-10"
      >
        &lt;/&gt; Code Snippets
      </button>
    );
  }

  const activeEnv = environments.find(e => e.id === activeEnvironmentId) || null;
  const req = activeRequest;

  // Substitute vars for snippet generation
  const finalUrl = replaceVariables(req.url, activeEnv);
  const finalBody = typeof req.body === 'string' ? replaceVariables(req.body, activeEnv) : req.body;
  const finalBearer = replaceVariables(req.bearerToken, activeEnv);
  const finalUser = replaceVariables(req.basicUser, activeEnv);
  const finalPass = replaceVariables(req.basicPass, activeEnv);

  const headers: Record<string, string> = {};
  req.headers.forEach((h: any) => {
    if (h.enabled && h.key) {
      headers[replaceVariables(h.key, activeEnv)] = replaceVariables(h.value, activeEnv);
    }
  });

  if (req.authType === 'bearer' && finalBearer) {
    headers['Authorization'] = `Bearer ${finalBearer}`;
  } else if (req.authType === 'basic' && (finalUser || finalPass)) {
    const encoded = btoa(`${finalUser}:${finalPass}`);
    headers['Authorization'] = `Basic ${encoded}`;
  }

  // append params to url
  let urlObj: URL | undefined;
  try {
    urlObj = new URL(finalUrl.startsWith('http') ? finalUrl : `http://${finalUrl}`);
    req.params.forEach(p => {
      if (p.enabled && p.key && urlObj) {
        urlObj.searchParams.append(replaceVariables(p.key, activeEnv), replaceVariables(p.value, activeEnv));
      }
    });
  } catch(e) {}
  const fullUrlStr = urlObj ? urlObj.toString() : finalUrl;

  const generateCurl = () => {
    let cmd = `curl --request ${req.method} \\\n  --url '${fullUrlStr}'`;
    Object.entries(headers).forEach(([k, v]) => {
      cmd += ` \\\n  --header '${k}: ${v}'`;
    });
    if (req.method !== 'GET' && finalBody) {
      cmd += ` \\\n  --data '${finalBody.replace(/'/g, "'\\''")}'`;
    }
    return cmd;
  };

  const generateFetch = () => {
    let code = `const options = {\n  method: '${req.method}',\n`;
    if (Object.keys(headers).length > 0) {
      code += `  headers: ${JSON.stringify(headers, null, 4).replace(/\n/g, '\n  ')},\n`;
    }
    if (req.method !== 'GET' && finalBody) {
      code += `  body: ${JSON.stringify(finalBody)}\n`;
    }
    code += `};\n\nfetch('${fullUrlStr}', options)\n  .then(res => res.json())\n  .then(res => console.log(res))\n  .catch(err => console.error(err));`;
    return code;
  };

  const generateAxios = () => {
    let code = `const axios = require('axios');\n\nconst options = {\n  method: '${req.method}',\n  url: '${fullUrlStr}',\n`;
    if (Object.keys(headers).length > 0) {
      code += `  headers: ${JSON.stringify(headers, null, 4).replace(/\n/g, '\n  ')},\n`;
    }
    if (req.method !== 'GET' && finalBody) {
      code += `  data: ${JSON.stringify(finalBody)}\n`;
    }
    code += `};\n\naxios.request(options)\n  .then(res => console.log(res.data))\n  .catch(err => console.error(err));`;
    return code;
  };

  const codeString = lang === 'curl' ? generateCurl() : lang === 'fetch' ? generateFetch() : generateAxios();

  return (
    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface border border-border rounded-lg shadow-2xl w-full max-w-2xl flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold">Code Snippets</h2>
          <button onClick={() => setOpen(false)} className="text-textMuted hover:text-text">✕</button>
        </div>
        <div className="flex border-b border-border">
          {['curl', 'fetch', 'axios'].map(l => (
            <button
              key={l}
              onClick={() => setLang(l as any)}
              className={`flex-1 py-2 text-sm font-medium border-b-2 transition-colors ${lang === l ? 'border-primary-500 text-primary-500' : 'border-transparent text-textMuted hover:text-text'}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="p-4 flex-1 overflow-auto">
          <pre className="text-xs font-mono text-text bg-background p-4 rounded border border-border whitespace-pre-wrap">
            {codeString}
          </pre>
        </div>
        <div className="p-4 border-t border-border flex justify-end">
          <button 
            onClick={() => navigator.clipboard.writeText(codeString)}
            className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            Copy to Clipboard
          </button>
        </div>
      </div>
    </div>
  );
}
