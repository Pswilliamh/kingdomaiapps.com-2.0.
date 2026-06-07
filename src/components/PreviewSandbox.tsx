import React, { useState, useEffect, useRef } from "react";

interface PreviewSandboxProps {
  code: string;
  appName: string;
}

export function PreviewSandbox({ code, appName }: PreviewSandboxProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);
  const [iframeError, setIframeError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Strip imports and adjust code for Babel Standalone
  const prepareCodeForIframe = (rawCode: string) => {
    try {
      // 1. Remove standard react & lucide imports
      let clean = rawCode.replace(/import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?/g, "");
      
      // 2. Remove any export statements (such as 'export default' or 'export ')
      clean = clean.replace(/export\s+default\s+/g, "");
      clean = clean.replace(/export\s+(const|function|class|let|var)\s+/g, "$1 ");

      return clean;
    } catch (e) {
      return rawCode;
    }
  };

  useEffect(() => {
    if (activeTab !== "preview" || !iframeRef.current) return;

    const iframe = iframeRef.current;
    const cleanSource = prepareCodeForIframe(code);

    // Create the full index.html source code for the running frame
    const srcDocContent = `
      <!DOCTYPE html>
      <html lang="en" class="dark">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview Sandbox</title>
        
        <!-- Tailwind CDN -->
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
          tailwind.config = {
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  slate: { 
                    950: '#020617',
                    900: '#0f172a'
                  }
                }
              }
            }
          }
        </script>

        <!-- UMD React standard dependencies -->
        <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js" crossorigin></script>
        <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js" crossorigin></script>
        
        <!-- Babel Standalone compiler -->
        <script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.24.0/babel.min.js" crossorigin></script>

        <style>
          /* Smooth custom scrollbars inside sandboxed apps */
          ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
          }
          ::-webkit-scrollbar-track {
            background: #020617;
          }
          ::-webkit-scrollbar-thumb {
            background: #1e293b;
            border-radius: 4px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: #334155;
          }
          body {
            background-color: #020617;
            color: #f8fafc;
            margin: 0;
            font-family: ui-sans-serif, system-ui, sans-serif;
          }
        </style>
      </head>
      <body>
        <div id="root">
          <div class="flex flex-col items-center justify-center min-h-screen space-y-4 text-center p-6 bg-slate-950">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400"></div>
            <p class="text-xs text-slate-400 font-mono">Assembling sovereign web-estate variables...</p>
          </div>
        </div>

        <script type="text/babel">
          // Error handler within the compiled React domain
          window.addEventListener('error', (event) => {
            window.parent.postMessage({ type: 'SANDBOX_ERROR', message: event.message }, '*');
          });

          try {
            // Unpack standard hooks onto the window scope to let AI write code naturally
            const { useState, useEffect, useRef, useMemo, useCallback } = React;
            
            ${cleanSource}

            const container = document.getElementById('root');
            const root = ReactDOM.createRoot(container);
            root.render(<App />);
          } catch (err) {
            window.parent.postMessage({ type: 'SANDBOX_ERROR', message: err.message }, '*');
          }
        </script>
      </body>
      </html>
    `;

    // Reset errors prior to reloading
    setIframeError(null);
    iframe.srcdoc = srcDocContent;

  }, [code, activeTab]);

  // Catch errors broadcasted from our compiled sandbox
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "SANDBOX_ERROR") {
        setIframeError(event.data.message);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-[580px] md:h-[650px] border border-slate-800 bg-slate-950 rounded-2xl overflow-hidden shadow-2xl relative group">
      
      {/* Sandbox Navigation Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-900 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          {/* Decorative Terminal Dots */}
          <div className="flex space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 block"></span>
          </div>
          <span className="text-slate-400 font-mono text-xs truncate max-w-[180px] sm:max-w-[300px]">
            {appName ? `${appName}.estate` : "manifested_app_estate.ts"}
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center space-x-2 bg-slate-950 px-1 py-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab("preview")}
            className={`px-3 py-1 text-xs font-semibold rounded transition-all cursor-pointer ${
              activeTab === "preview"
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`px-3 py-1 text-xs font-semibold rounded transition-all cursor-pointer ${
              activeTab === "code"
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Code
          </button>
        </div>
      </div>

      {/* Main Sandbox Stage */}
      <div className="flex-1 bg-slate-950 relative overflow-hidden">
        {activeTab === "preview" ? (
          <>
            {/* Standard error banner inside the preview */}
            {iframeError && (
              <div className="absolute inset-x-0 top-0 bg-red-950/90 text-red-300 px-4 py-3 border-b border-red-800 text-xs font-mono backdrop-blur z-20 flex items-start gap-2.5">
                <svg className="w-4 h-4 text-red-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="flex-1">
                  <p className="font-bold">Sandbox Render Error</p>
                  <p className="text-[10px] mt-0.5 opacity-90">{iframeError}</p>
                </div>
                <button 
                  onClick={() => setIframeError(null)} 
                  className="text-red-400 hover:text-red-200 text-xs font-bold font-mono px-1.5 py-0.5 rounded border border-red-800"
                >
                  Dismiss
                </button>
              </div>
            )}
            
            {/* The sandboxed iframe itself */}
            <iframe
              ref={iframeRef}
              className="w-full h-full bg-slate-950 border-none"
              title="Sovereign App Live View"
              sandbox="allow-scripts allow-same-origin allow-modals"
            />
          </>
        ) : (
          /* Code View Mode */
          <div className="w-full h-full p-4 relative overflow-auto bg-slate-950 font-mono text-xs text-slate-300">
            {/* Copy Button */}
            <button
              onClick={handleCopyCode}
              className="absolute right-4 top-4 px-3 py-1.5 text-xs font-semibold bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 rounded-lg backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer z-10"
            >
              {copied ? (
                <>
                  <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  <span>Copy Code</span>
                </>
              )}
            </button>

            {/* Simulated Code Highlight layout */}
            <pre className="p-2 pt-8 leading-relaxed selection:bg-violet-800/60">
              <code>{code}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Floating interactive hint watermark */}
      <div className="absolute bottom-3 right-3 opacity-40 hover:opacity-100 transition-all font-mono text-[9px] text-slate-500 bg-slate-900 px-2 py-0.5 border border-slate-800 rounded">
        Sovereign Sandboxed Container v2.0
      </div>
    </div>
  );
}
