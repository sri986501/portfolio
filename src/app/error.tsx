'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, RotateCcw, Home, AlertOctagon, Terminal } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalRouteError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error for debugging while preserving stack traces
    console.error('Unhandled Route Error in App Router:', error);
  }, [error]);

  const isChunkError =
    error?.message?.toLowerCase().includes('chunk') ||
    error?.name === 'ChunkLoadError' ||
    error?.message?.toLowerCase().includes('dynamically imported');

  return (
    <div className="min-h-screen bg-[#08080A] text-slate-100 flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-red-600 selection:text-white">
      <div className="max-w-xl w-full rounded-3xl bg-gradient-to-b from-[#160D12] via-[#0F0B10] to-[#0A070B] border border-red-500/30 p-6 sm:p-10 shadow-2xl space-y-6">
        
        {/* Error Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0 shadow-[0_0_20px_rgba(239,68,68,0.25)]">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-red-400 font-bold">
              {isChunkError ? 'ASSET SYNCHRONIZATION ERROR' : 'APPLICATION RECOVERY'}
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
              {isChunkError ? 'New Build Assets Detected' : 'Something Interrupted the View'}
            </h1>
          </div>
        </div>

        {/* Informative Explanation (No Fake Content, No Silent Swallowing) */}
        <div className="space-y-3">
          <p className="text-sm text-zinc-300 leading-relaxed font-light">
            {isChunkError
              ? 'A newer version of the site was deployed while your browser held an older cached chunk bundle. Refreshing will load the fresh scripts.'
              : 'An unexpected runtime condition occurred while rendering this view. You can safely retry rendering or reload the page below.'}
          </p>

          {/* Technical Diagnostics */}
          <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-zinc-400 space-y-1 overflow-x-auto">
            <div className="flex items-center gap-2 text-zinc-300 font-semibold">
              <Terminal className="w-3.5 h-3.5 text-red-400" />
              <span>Diagnostic Information:</span>
            </div>
            <div className="text-red-300/90 break-words">
              {error?.message || 'Unknown runtime error'}
            </div>
            {error?.digest && (
              <div className="text-zinc-500 text-[10px]">
                Digest: {error.digest}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={() => reset()}
            className="flex-1 min-w-[140px] px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/25 active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <button
            onClick={() => window.location.reload()}
            className="flex-1 min-w-[140px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all border border-white/10 active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Hard Refresh</span>
          </button>

          <Link
            href="/"
            className="w-full px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white font-mono text-xs text-center flex items-center justify-center gap-2 transition-colors border border-white/5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Portfolio Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
