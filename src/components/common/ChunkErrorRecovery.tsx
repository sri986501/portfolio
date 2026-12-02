'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

const RELOAD_KEY = 'chunk_reload_timestamp';
const RELOAD_ATTEMPTS_KEY = 'chunk_reload_attempts';
const MAX_AUTO_RELOADS = 2;
const COOLDOWN_MS = 15000;

export function ChunkErrorRecovery() {
  const [persistentError, setPersistentError] = useState<string | null>(null);

  useEffect(() => {
    const isChunkError = (message: string) => {
      const lower = message.toLowerCase();
      return (
        lower.includes('loading chunk') ||
        lower.includes('chunkloaderror') ||
        lower.includes('loading css chunk') ||
        lower.includes('failed to fetch dynamically imported module')
      );
    };

    const handleChunkFailure = (errorMessage: string) => {
      try {
        const now = Date.now();
        const lastReload = parseInt(sessionStorage.getItem(RELOAD_KEY) || '0', 10);
        const attempts = parseInt(sessionStorage.getItem(RELOAD_ATTEMPTS_KEY) || '0', 10);

        if (now - lastReload > COOLDOWN_MS) {
          // Reset attempts after cooldown
          sessionStorage.setItem(RELOAD_ATTEMPTS_KEY, '1');
          sessionStorage.setItem(RELOAD_KEY, now.toString());
          window.location.reload();
          return;
        }

        if (attempts < MAX_AUTO_RELOADS) {
          sessionStorage.setItem(RELOAD_ATTEMPTS_KEY, (attempts + 1).toString());
          sessionStorage.setItem(RELOAD_KEY, now.toString());
          window.location.reload();
          return;
        }

        // Exhausted auto-reloads; show manual recovery notification
        setPersistentError(errorMessage);
      } catch {
        // Fallback if sessionStorage is disabled/blocked
        window.location.reload();
      }
    };

    const handleWindowError = (event: ErrorEvent) => {
      const msg = event?.message || event?.error?.message || '';
      if (isChunkError(msg)) {
        event.preventDefault();
        handleChunkFailure(msg);
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const msg = event?.reason?.message || String(event?.reason || '');
      if (isChunkError(msg)) {
        event.preventDefault();
        handleChunkFailure(msg);
      }
    };

    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  if (!persistentError) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 p-4 rounded-xl bg-[#140C0F] border border-red-500/40 shadow-2xl text-white backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-red-500/20 text-red-400 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="flex-1 space-y-1">
          <h4 className="text-sm font-bold text-white tracking-wide">
            Updated Assets Available
          </h4>
          <p className="text-xs text-zinc-300 leading-relaxed font-light">
            A new version of the application was deployed. A clean refresh will load the latest assets.
          </p>
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => {
                sessionStorage.removeItem(RELOAD_ATTEMPTS_KEY);
                sessionStorage.removeItem(RELOAD_KEY);
                window.location.reload();
              }}
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-medium flex items-center gap-1.5 transition-colors shadow-lg shadow-red-600/30"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Now</span>
            </button>
            <button
              onClick={() => setPersistentError(null)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-300 text-xs font-mono transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
