export default function Loading() {
  return (
    <div className="min-h-screen bg-[#08080A] text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      {/* Animated Glowing Loader */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-violet-500/20 animate-ping" />
        <div className="absolute inset-0 rounded-full border-2 border-t-violet-500 border-r-rose-500 border-b-transparent border-l-transparent animate-spin" />
        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-violet-600/30 to-red-600/30 backdrop-blur-md flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        </div>
      </div>

      {/* Loading Text */}
      <div className="text-center space-y-1.5 font-mono">
        <div className="text-xs tracking-[0.25em] uppercase text-zinc-300 font-bold">
          LOADING PORTFOLIO
        </div>
        <div className="text-[11px] text-zinc-500 tracking-wider">
          Sriprabanchan V • Full Stack AI Engineer
        </div>
      </div>

      {/* Skeleton Pulse Bar */}
      <div className="w-48 h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-[shimmer_1.5s_infinite]" />
      </div>
    </div>
  );
}
