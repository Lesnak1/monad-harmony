'use client';

export function WatchPlaceholder() {
  return (
    <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-void-900/50 to-void-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
      <div className="text-center p-8">
        {/* Watch SVG Icon */}
        <div className="w-32 h-32 mx-auto mb-4 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute inset-2 bg-void-900 rounded-full border-2 border-primary-500/30">
            <div className="absolute inset-4 bg-black rounded-full flex items-center justify-center">
              <div className="text-primary-400 text-xs font-bold">
                <div className="mb-1">MONAD</div>
                <div className="text-white text-lg font-mono">12:34</div>
                <div className="text-primary-300 text-xs">HARMONY</div>
              </div>
            </div>
          </div>
          {/* Crown */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-6 bg-primary-500 rounded-r"></div>
        </div>
        
        <h3 className="text-xl font-display font-bold mb-2 text-gradient">
          Monad Harmony
        </h3>
        <p className="text-gray-400 text-sm">
          Blockchain Smartwatch
        </p>
        
        {/* Status Indicators */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-300">Mining</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-300">Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}