import Link from 'next/link';
import { Compass, Home, Sparkles, Terminal, FileText, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090A0D] text-slate-100 flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-violet-600 selection:text-white relative overflow-hidden">
      
      {/* Background radial ambient lights */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[140px] -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[140px] -bottom-20 -right-20 pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full rounded-3xl bg-gradient-to-b from-[#131118] via-[#0E0D13] to-[#0A0A0E] border border-white/10 p-8 sm:p-12 shadow-2xl text-center space-y-8">
        
        {/* 404 Badge */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-400 font-mono text-xs uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-violet-400" />
            <span>HTTP 404 • UNCHARTED ROUTE</span>
          </div>

          <h1 className="text-6xl sm:text-7xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-rose-300 to-red-400">
            404
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
            Page Not Found
          </h2>

          <p className="text-sm text-zinc-400 leading-relaxed font-light">
            The path you navigated to does not exist or may have been consolidated into the main editorial experience.
          </p>
        </div>

        {/* Quick Destinations */}
        <div className="space-y-2.5 pt-2 text-left">
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block text-center">
            AVAILABLE DESTINATIONS
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              href="/"
              className="p-3 rounded-xl bg-white/[0.03] hover:bg-violet-600/20 border border-white/[0.08] hover:border-violet-500/40 transition-all flex items-center gap-2.5 text-xs text-zinc-200 group"
            >
              <Home className="w-4 h-4 text-violet-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-white">Technical View</div>
                <div className="text-[10px] text-zinc-400">Engineering &amp; AI</div>
              </div>
            </Link>

            <Link
              href="/"
              className="p-3 rounded-xl bg-white/[0.03] hover:bg-red-600/20 border border-white/[0.08] hover:border-red-500/40 transition-all flex items-center gap-2.5 text-xs text-zinc-200 group"
            >
              <Sparkles className="w-4 h-4 text-red-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-white">Creative View</div>
                <div className="text-[10px] text-zinc-400">Design &amp; Strategy</div>
              </div>
            </Link>

            <Link
              href="/dashboard"
              className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition-all flex items-center gap-2.5 text-xs text-zinc-200 group"
            >
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-white">Dev Dashboard</div>
                <div className="text-[10px] text-zinc-400">Telemetry &amp; Stats</div>
              </div>
            </Link>

            <Link
              href="/resume"
              className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition-all flex items-center gap-2.5 text-xs text-zinc-200 group"
            >
              <FileText className="w-4 h-4 text-amber-400 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <div className="font-semibold text-white">Digital Resume</div>
                <div className="text-[10px] text-zinc-400">Verified Credentials</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Back Link */}
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
