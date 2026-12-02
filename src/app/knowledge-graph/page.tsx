'use client';

import React from 'react';
import { KnowledgeGraphCanvas } from '@/components/graph/KnowledgeGraphCanvas';
import { Network } from 'lucide-react';

export default function KnowledgeGraphPage() {
  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800">
        <div className="flex items-center gap-2">
          <Network className="w-6 h-6 text-indigo-400" />
          <h1 className="text-2xl font-black text-white">Developer AI Knowledge Graph</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Interactive skill galaxy mapping relationships between skills, frameworks, certifications, and live production projects.
        </p>
      </div>

      <KnowledgeGraphCanvas />
    </div>
  );
}
