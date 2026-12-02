'use client';

import React, { useEffect } from 'react';
import { RefreshCw, RotateCcw, AlertTriangle } from 'lucide-react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('Root Layout Critical Error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#08080A] text-slate-100 min-h-screen flex items-center justify-center p-4 font-sans antialiased">
        <div className="max-w-md w-full rounded-3xl bg-[#140C10] border border-red-500/30 p-8 shadow-2xl text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 mx-auto">
            <AlertTriangle className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] tracking-widest uppercase text-red-400 font-bold">
              CRITICAL RECOVERY BOUNDARY
            </span>
            <h1 className="text-2xl font-black uppercase text-white tracking-tight">
              Application Reset
            </h1>
            <p className="text-xs text-zinc-300 leading-relaxed font-light">
              A root-level layout disruption occurred. Resetting state or refreshing the document will restore application services.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-red-300/90 text-left overflow-x-auto">
            {error?.message || 'Root layout exception'}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => reset()}
              className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-semibold uppercase flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry</span>
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-semibold uppercase flex items-center justify-center gap-2 transition-colors border border-white/10"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload</span>
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
