'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Share2, 
  Calendar, 
  CalendarDays, 
  Code2, 
  GitBranch, 
  FolderKanban, 
  Sparkles, 
  Network, 
  Clock, 
  BookOpen, 
  Trophy, 
  Terminal, 
  BarChart3, 
  ShieldCheck,
  Settings,
  FileText,
  Download,
  Globe,
  Award
} from 'lucide-react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  highlight?: boolean;
}

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { connectors, contests, projects, resumes } = useDeveloperStore();

  const connectedCount = connectors.filter(c => c.connected).length;
  const upcomingContestsCount = contests.length;

  const navGroups: { groupTitle: string; items: NavItem[] }[] = [
    {
      groupTitle: 'Core Platform',
      items: [
        { name: 'Public Portfolio', href: '/', icon: Globe },
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Resume Builder', href: '/resume', icon: FileText, highlight: true, badge: `${resumes.length}` },
        { name: 'Platform Connectors', href: '/platforms', icon: Share2, badge: `${connectedCount}/15` },
        { name: 'Upcoming Contests', href: '/events', icon: Calendar, badge: `${upcomingContestsCount}` },
        { name: 'Smart Calendar', href: '/calendar', icon: CalendarDays }
      ]
    },
    {
      groupTitle: 'Analytics & Projects',
      items: [
        { name: 'Project Manager', href: '/projects', icon: FolderKanban, badge: `${projects.length}` },
        { name: 'Coding Stats', href: '/coding', icon: Code2 },
        { name: 'GitHub Analytics', href: '/github', icon: GitBranch }
      ]
    },
    {
      groupTitle: 'AI & Knowledge',
      items: [
        { name: 'AI Career Assistant', href: '/ai-copilot', icon: Sparkles, highlight: true },
        { name: 'Knowledge Graph', href: '/knowledge-graph', icon: Network },
        { name: 'Career Timeline', href: '/timeline', icon: Clock }
      ]
    },
    {
      groupTitle: 'Management & System',
      items: [
        { name: 'Resume Manager', href: '/admin/resume', icon: FileText },
        { name: 'Skills Manager', href: '/admin?tab=skills', icon: Code2 },
        { name: 'Certificates Manager', href: '/admin?tab=certificates', icon: Award },
        { name: 'Export Resume', href: '/resume?tab=export', icon: Download },
        { name: 'Portfolio Settings', href: '/settings', icon: Settings },
        { name: 'Admin CMS', href: '/admin', icon: ShieldCheck }
      ]
    }
  ];


  return (
    <aside className="w-64 shrink-0 hidden lg:block glass-panel border-r border-slate-800/60 min-h-[calc(100vh-61px)] p-3 font-sans">
      <div className="space-y-6 sticky top-[73px]">
        {navGroups.map((group, idx) => (
          <div key={idx}>
            <div className="px-3 mb-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
              {group.groupTitle}
            </div>
            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive 
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-glow-accent' 
                        : item.highlight
                        ? 'text-purple-300 hover:bg-purple-950/30 hover:text-purple-200 border border-purple-500/20 bg-purple-950/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : item.highlight ? 'text-purple-400' : 'text-slate-400'}`} />
                      <span>{item.name}</span>
                    </div>

                    {item.badge && (
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                        isActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
};
