'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { INITIAL_CERTIFICATES } from '@/lib/data/mockDeveloperData';
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const { certificates } = useDeveloperStore();
  const certList = (certificates && certificates.length > 0) ? certificates : INITIAL_CERTIFICATES;

  return (
    <section id="certifications" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Industry Certifications
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl">
            Accredited courses completed across artificial intelligence, database systems, and foundational programming.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certList.map((cert) => (
            <div
              key={cert.id}
              className="p-5 rounded-2xl bg-[#0e0e14]/90 border border-white/[0.08] hover:border-sky-500/30 transition-all duration-200 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.06]">
                    {cert.issuer}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-white group-hover:text-sky-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Credential Active</span>
                </span>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
