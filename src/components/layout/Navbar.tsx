'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { 
  Terminal, 
  Bell, 
  User, 
  CheckCircle2, 
  LogOut, 
  Palette,
  Search,
  ChevronDown,
  Layers,
  Settings,
  Share2
} from 'lucide-react';
import { ThemeMode, AccentColor } from '@/lib/types';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal, onOpenAuth }) => {
  const { 
    user, 
    isAuthenticated, 
    logout, 
    theme, 
    setTheme, 
    accentColor, 
    setAccentColor,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    loginWithGoogle
  } = useDeveloperStore();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const themeOptions: { id: ThemeMode; name: string }[] = [
    { id: 'dark', name: 'Dark Mode' },
    { id: 'midnight', name: 'Midnight Blue' },
    { id: 'cyberpunk', name: 'Cyberpunk Neon' },
    { id: 'synthwave', name: 'Synthwave Purple' },
    { id: 'light', name: 'Clean Light' }
  ];

  const accentOptions: { id: AccentColor; name: string; hex: string }[] = [
    { id: 'indigo', name: 'Indigo Glow', hex: '#6366f1' },
    { id: 'emerald', name: 'Emerald Cyber', hex: '#10b981' },
    { id: 'violet', name: 'Violet Pulse', hex: '#8b5cf6' },
    { id: 'cyan', name: 'Cyan Matrix', hex: '#06b6d4' },
    { id: 'amber', name: 'Amber Gold', hex: '#f59e0b' },
    { id: 'rose', name: 'Rose Crimson', hex: '#f43f5e' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/60 backdrop-blur-md">
      <div className="px-4 py-2.5 flex items-center justify-between gap-4">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 p-0.5 shadow-glow-accent group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Terminal className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                  DevOS
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {user.portfolioVersion}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono hidden sm:block">Developer Platform</p>
            </div>
          </Link>

          <Link
            href="/"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <span>Public Portfolio</span>
          </Link>
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center relative max-w-md w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search projects, skills, contests, connectors..."
            className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-sans"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          
          {/* Status badge */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="truncate max-w-[120px]">{user.currentStatus}</span>
          </div>

          {/* Theme Selector */}
          <div className="relative">
            <button
              onClick={() => setShowThemePicker(!showThemePicker)}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-slate-300"
              title="Theme Customizer"
            >
              <Palette className="w-4 h-4 text-indigo-400" />
            </button>

            {showThemePicker && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel bg-slate-900 border border-slate-800 p-3 shadow-2xl z-50">
                <div className="text-xs font-semibold text-slate-300 mb-2">Select Theme</div>
                <div className="space-y-1 mb-3">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { setTheme(opt.id); setShowThemePicker(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                        theme === opt.id ? 'bg-indigo-600/20 text-indigo-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <span>{opt.name}</span>
                      {theme === opt.id && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-semibold text-slate-300 mb-2 pt-2 border-t border-slate-800">Accent Color</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {accentOptions.map((acc) => (
                    <button
                      key={acc.id}
                      onClick={() => { setAccentColor(acc.id); setShowThemePicker(false); }}
                      className={`p-1.5 rounded-lg border text-[11px] flex items-center gap-1.5 ${
                        accentColor === acc.id ? 'border-indigo-500 bg-slate-800 text-white' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: acc.hex }}></span>
                      <span className="truncate">{acc.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-slate-300"
            >
              <Bell className="w-4 h-4 text-indigo-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel bg-slate-900 border border-slate-800 p-4 shadow-2xl z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  {notifications.length > 0 && (
                    <button onClick={clearAllNotifications} className="text-[11px] text-slate-400">Clear</button>
                  )}
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} onClick={() => markNotificationRead(n.id)} className="p-2 rounded-xl bg-slate-800/50 text-xs">
                      <p className="font-bold text-white">{n.title}</p>
                      <p className="text-slate-400 mt-0.5">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile & Auth */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/60"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-lg object-cover ring-2 ring-indigo-500/40" />
                <span className="text-xs font-medium text-slate-200 hidden md:inline truncate max-w-[100px]">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel bg-slate-900 border border-slate-800 p-3 shadow-2xl z-50">
                  <div className="px-2 py-1.5 mb-2 border-b border-slate-800">
                    <p className="text-xs font-bold text-white">{user.name}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{user.email}</p>
                  </div>
                  <Link href="/admin" onClick={() => setShowProfileMenu(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" /> Admin CMS
                  </Link>
                  <Link href="/settings" onClick={() => setShowProfileMenu(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 flex items-center gap-2">
                    <Settings className="w-3.5 h-3.5 text-indigo-400" /> Settings
                  </Link>
                  <button onClick={() => { logout(); setShowProfileMenu(false); }} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 mt-1 border-t border-slate-800/80 pt-2">
                    <LogOut className="w-3.5 h-3.5 text-rose-400" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={loginWithGoogle}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-glow-accent transition-all flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              <span>Google Login</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
