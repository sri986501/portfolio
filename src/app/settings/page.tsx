'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Settings, ShieldCheck, Download, Bell, User, Share2, Palette, Database } from 'lucide-react';

export default function SettingsPage() {
  const { user, connectors, theme, setTheme, accentColor, setAccentColor, resetToDefaults } = useDeveloperStore();

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(user, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "devos-profile-export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Platform Settings & Security</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Manage your Google Authentication session, connected platforms, notifications, theme preferences, and data privacy.
          </p>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="space-y-6">
        
        {/* Google Account Section */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-400" />
            <span>Google & Authentication Account</span>
          </h2>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-white">{user.name}</p>
              <p className="text-slate-400 font-mono">{user.email}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[11px]">
              Active Google Session
            </span>
          </div>
        </div>

        {/* Customization */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-indigo-400" />
            <span>Appearance & Theme</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Theme Mode</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value as any)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white">
                <option value="dark">Dark Mode</option>
                <option value="midnight">Midnight Blue</option>
                <option value="cyberpunk">Cyberpunk Neon</option>
                <option value="synthwave">Synthwave Purple</option>
                <option value="light">Clean Light</option>
              </select>
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Accent Color</label>
              <select value={accentColor} onChange={(e) => setAccentColor(e.target.value as any)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white">
                <option value="indigo">Indigo Glow</option>
                <option value="emerald">Emerald Cyber</option>
                <option value="violet">Violet Pulse</option>
                <option value="cyan">Cyan Matrix</option>
                <option value="amber">Amber Gold</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Export & Reset */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-400" />
            <span>Data Export & Privacy</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-glow-accent"
            >
              <Download className="w-4 h-4" />
              <span>Export Full Profile Data (.json)</span>
            </button>

            <button
              onClick={() => {
                if (confirm('Reset platform data to default state?')) {
                  resetToDefaults();
                  if (typeof window !== 'undefined') localStorage.removeItem('dev-os-store-v1');
                  alert('Data reset complete!');
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-bold"
            >
              Reset Data to Defaults
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
