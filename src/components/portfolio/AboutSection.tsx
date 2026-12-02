'use client';

import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      aria-label="About Sriprabanchan V"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#0B0C0F] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Subtle Ambient Radial Backlight */}
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] bg-[#A77CF2]/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* LEFT: 02 — ABOUT / WHO I AM. */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
                02 — ABOUT
              </span>
            </div>

            <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.88] select-none">
              ABOUT<br />
              <span className="text-zinc-500 hover:text-white transition-colors duration-300">
                ME.
              </span>
            </h2>

            {/* Academic & Degree Line */}
            <div className="pt-8 space-y-2 font-mono text-xs text-zinc-400 border-t border-white/[0.08]">
              <div className="text-zinc-200 font-semibold tracking-wide">
                B.Tech Artificial Intelligence and Data Science
              </div>
              <div className="text-zinc-400 text-[11px]">
                Kalaignar Karunanidhi Institute of Technology
              </div>
              <div className="text-zinc-500 text-[11px]">
                Coimbatore
              </div>
              <div className="text-[11px] text-zinc-400 pt-1">
                CGPA: <span className="text-white font-bold">8.43</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Actual Description with Large Editorial Typography and Huge Whitespace */}
          <div className="lg:col-span-7 space-y-10 text-zinc-200">
            
            <div className="space-y-6 text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed tracking-tight text-zinc-100">
              <p>
                &ldquo;I’m Sriprabanchan V, a B.Tech Artificial Intelligence and Data Science student focused on Full Stack AI Engineering, AI/ML, Generative AI and scalable software systems.
              </p>
              <p>
                I enjoy turning ideas into practical products by combining software engineering, artificial intelligence and problem solving.&rdquo;
              </p>
            </div>

            {/* Core Competencies Badges with Editorial Spacing */}
            <div className="space-y-4 pt-6 border-t border-white/[0.08]">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 block font-semibold">
                Technical Disciplines
              </span>
              <div className="flex flex-wrap gap-2.5 font-mono text-xs">
                {[
                  'Python Full Stack',
                  'AI / ML & NLP',
                  'Deep Learning (CNN & LSTM)',
                  'Relational & NoSQL Databases',
                  'Competitive Programming',
                  'UI/UX & Poster Design'
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 font-medium hover:border-[#A77CF2]/50 hover:text-white hover:bg-[#A77CF2]/[0.05] transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Editorial Focus Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/[0.08]">
              <div className="space-y-2">
                <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-wider font-bold block">
                  01 / ARCHITECTURE
                </span>
                <h3 className="font-bold text-white text-base">Full-Stack Python &amp; Web</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  Production backends with Python, Django, Flask, Next.js, MySQL, Supabase, and MongoDB designed for robust performance.
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-wider font-bold block">
                  02 / INTELLIGENCE
                </span>
                <h3 className="font-bold text-white text-base">Applied AI &amp; Algorithms</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  NLP, TF-IDF vectorization, speech recognition, and neural models paired with strong competitive problem solving fundamentals.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
