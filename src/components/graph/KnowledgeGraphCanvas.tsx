'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { KnowledgeNode } from '@/lib/types';
import { Network } from 'lucide-react';

export const KnowledgeGraphCanvas: React.FC = () => {
  const { knowledgeNodes } = useDeveloperStore();
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode | null>(knowledgeNodes[0] || null);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const categories = ['All', 'Skill', 'Project', 'Framework'];

  const filteredNodes = filterCategory === 'All'
    ? knowledgeNodes
    : knowledgeNodes.filter(n => n.category === filterCategory);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 440);

    const nodePositions: { [id: string]: { x: number; y: number; vx: number; vy: number } } = {};

    filteredNodes.forEach((node, i) => {
      const angle = (i / filteredNodes.length) * 2 * Math.PI;
      const radius = 130 + (i % 2 === 0 ? 30 : -30);
      nodePositions[node.id] = {
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background subtle grid
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.2)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Connections
      filteredNodes.forEach((node) => {
        const pos1 = nodePositions[node.id];
        if (!pos1) return;

        node.connections.forEach((targetId) => {
          const pos2 = nodePositions[targetId];
          if (pos2) {
            const isHighlighted = selectedNode && (selectedNode.id === node.id || selectedNode.id === targetId);
            ctx.beginPath();
            ctx.moveTo(pos1.x, pos1.y);
            ctx.lineTo(pos2.x, pos2.y);
            ctx.strokeStyle = isHighlighted ? 'rgba(99, 102, 241, 0.8)' : 'rgba(51, 65, 85, 0.4)';
            ctx.lineWidth = isHighlighted ? 2 : 1;
            ctx.stroke();
          }
        });
      });

      // Update positions & render Nodes
      filteredNodes.forEach((node) => {
        const pos = nodePositions[node.id];
        if (!pos) return;

        pos.x += pos.vx;
        pos.y += pos.vy;

        if (pos.x < 40 || pos.x > width - 40) pos.vx *= -1;
        if (pos.y < 40 || pos.y > height - 40) pos.vy *= -1;

        const isSelected = selectedNode?.id === node.id;
        const nodeRadius = 14 + (node.level / 100) * 10;

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, nodeRadius + 8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(99, 102, 241, 0.3)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, nodeRadius, 0, Math.PI * 2);
        
        if (node.category === 'Skill') ctx.fillStyle = isSelected ? '#6366f1' : '#4f46e5';
        else if (node.category === 'Project') ctx.fillStyle = isSelected ? '#10b981' : '#059669';
        else ctx.fillStyle = isSelected ? '#8b5cf6' : '#7c3aed';
        
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#ffffff' : '#334155';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = isSelected ? 'bold 11px Inter, sans-serif' : '10px Inter, sans-serif';
        ctx.fillStyle = isSelected ? '#ffffff' : '#94a3b8';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, pos.x, pos.y + nodeRadius + 14);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [filteredNodes, selectedNode]);

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 font-sans space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-base font-bold text-white">Developer AI Knowledge Graph</h3>
            <p className="text-xs text-slate-400">Interactive galaxy connecting Skills, Projects & Tech Stack</p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filterCategory === cat ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
        <div className="lg:col-span-3 bg-slate-950/90 rounded-2xl border border-slate-800 relative overflow-hidden h-[440px]">
          <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 bg-slate-900/60 h-full flex flex-col justify-between">
          {selectedNode ? (
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {selectedNode.category}
              </span>
              <h4 className="text-lg font-extrabold text-white">{selectedNode.label}</h4>
              <p className="text-xs text-slate-300">Proficiency Level: <strong className="text-emerald-400">{selectedNode.level}%</strong></p>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: `${selectedNode.level}%` }}></div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500 text-center py-10">Select any node on graph to inspect</div>
          )}
        </div>
      </div>
    </div>
  );
};
