'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'kit28.24bad163@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const socialLinks = [
    { label: 'GITHUB', url: 'https://github.com/sri986501' },
    { label: 'LINKEDIN', url: 'https://linkedin.com/in/sriprabanchan-vetriyazhagan' },
    { label: 'LEETCODE', url: 'https://leetcode.com/711524bad163' },
    { label: 'CODECHEF', url: 'https://codechef.com/users/sriveridevi' }
  ];

  return (
    <section 
      id="contact" 
      aria-label="Contact Collaboration"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Background Soft Atmospheric Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-[#A77CF2]/[0.04] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20 sm:space-y-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
            06 — CONTACT
          </span>
        </div>

        {/* Powerful Headline */}
        <div className="space-y-4">
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.88] select-none">
            <span className="block text-zinc-400 hover:text-white transition-colors duration-300">
              HAVE AN IDEA?
            </span>
            <span className="block text-white hover:text-[#A77CF2] transition-colors duration-300">
              LET&apos;S MAKE IT REAL.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-light pt-2 max-w-xl">
            &ldquo;From a technical idea to a visual experience.&rdquo;
          </p>
        </div>

        {/* Minimal Direct Channels & Massive Email Callout */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          
          {/* Email Click / Copy */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-bold block">
              PRIMARY COMMUNICATION
            </span>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href={`mailto:${email}`}
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-white hover:text-[#A77CF2] transition-colors font-mono tracking-tight"
              >
                {email}
              </a>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyEmail}
                  className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono tracking-wider uppercase text-zinc-300 hover:text-white flex items-center gap-2 transition-all"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-400" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${email}`}
                  className="px-5 py-2 rounded-full bg-[#A77CF2] hover:bg-[#966be0] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_20px_rgba(167,124,242,0.4)]"
                >
                  <span>LET&apos;S CREATE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Social Links List */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-bold block">
              PLATFORMS &amp; CODE REPOSITORIES
            </span>
            <div className="flex flex-wrap gap-3 font-mono text-xs">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-[#A77CF2]/50 hover:bg-[#A77CF2]/[0.08] text-zinc-300 hover:text-white transition-all flex items-center gap-2"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#A77CF2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
