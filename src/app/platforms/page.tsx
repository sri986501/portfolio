'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Share2, RefreshCw, ExternalLink, CheckCircle2, XCircle, Edit3, ShieldCheck, Activity } from 'lucide-react';
import { PlatformId } from '@/lib/types';

export default function PlatformsPage() {
  const { connectors, toggleConnectorStatus, syncConnector } = useDeveloperStore();
  const [editingPlatform, setEditingPlatform] = useState<PlatformId | null>(null);
  const [usernameInput, setUsernameInput] = useState('');

  const connectedCount = connectors.filter(c => c.connected).length;

  const handleOpenEdit = (id: PlatformId, currentUsername: string) => {
    setEditingPlatform(id);
    setUsernameInput(currentUsername);
  };

  const handleSaveEdit = (id: PlatformId) => {
    if (usernameInput) {
      toggleConnectorStatus(id, usernameInput);
    }
    setEditingPlatform(null);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Share2 className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Global Platform Connectivity Hub</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Connect 15+ developer platforms (GitHub, LeetCode, CodeChef, Codeforces, Kaggle, Dev.to, LinkedIn, Stack Overflow) to aggregate live metrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-bold">
            Connected: {connectedCount} / 15 Platforms
          </div>
        </div>
      </div>

      {/* Grid of 15 Platform Connectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {connectors.map((c) => (
          <div
            key={c.id}
            className={`glass-panel p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
              c.connected ? 'border-slate-800 bg-slate-900/80' : 'border-slate-800/60 bg-slate-950/40 opacity-70'
            }`}
          >
            {/* Top Status & Name */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm ${
                    c.connected ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {c.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{c.name}</h3>
                    <p className="text-[11px] font-mono text-slate-400">
                      {c.connected ? `@${c.username}` : 'Not Connected'}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  c.connected 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}>
                  {c.connected ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  <span>{c.health}</span>
                </div>
              </div>

              {/* Stats Snapshot */}
              {c.connected && c.stats.length > 0 && (
                <div className="grid grid-cols-2 gap-2 my-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  {c.stats.map((s, idx) => (
                    <div key={idx} className="text-xs">
                      <span className="text-[10px] text-slate-500 font-mono block">{s.label}</span>
                      <span className="font-bold text-white font-mono">{s.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Editing Form Inline */}
            {editingPlatform === c.id ? (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Enter Username"
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSaveEdit(c.id)}
                    className="flex-1 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold"
                  >
                    Save & Sync
                  </button>
                  <button
                    onClick={() => setEditingPlatform(null)}
                    className="px-3 py-1 rounded-lg bg-slate-800 text-slate-400 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* Action Footer */
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(c.id, c.username)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 text-[11px]"
                  >
                    <Edit3 className="w-3 h-3 text-indigo-400" />
                    <span>{c.connected ? 'Configure' : 'Connect'}</span>
                  </button>

                  {c.connected && (
                    <button
                      onClick={() => syncConnector(c.id)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-indigo-400"
                      title="Sync Data Now"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {c.connected && (
                  <a
                    href={c.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    <span>Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}
