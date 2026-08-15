import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

export default function StatusBar({ activeFile, renderStats, renderMode, projectionMode }) {
  const [showDevStats, setShowDevStats] = useState(false);

  return (
    <footer className="h-6 bg-[#000000] border-t border-[#1f1f1f] px-3 flex items-center justify-between text-[11px] font-sans text-gray-400 z-20 select-none">
      {/* Left: Active File & Software Format */}
      <div className="flex items-center gap-3">
        <span className="text-gray-200 font-semibold">{activeFile?.name || 'No File'}</span>
        <span className="text-gray-600">|</span>
        <span className="text-sky-400 font-mono text-[10px]">{activeFile?.software} ({activeFile?.extension})</span>
        <span className="text-gray-600">|</span>
        <span className="text-gray-400 font-mono text-[10px]">Units: Meters (m) / kN</span>
      </div>

      {/* Center: Controls Hint */}
      <div className="hidden lg:flex items-center gap-4 text-gray-400 text-[10px]">
        <span>Left-Drag: Orbit</span>
        <span>Right-Drag: Pan</span>
        <span>Scroll: Zoom</span>
        <span>Hover: Edge Highlight</span>
      </div>

      {/* Right: Render Mode & Dev Stats Toggle */}
      <div className="flex items-center gap-3 font-mono text-[10px]">
        {showDevStats && (
          <span className="text-gray-300 bg-[#0a0a0a] px-2 py-0.5 rounded border border-[#1f1f1f]">
            FPS: <strong>{renderStats?.fps || 60}</strong> | Polys: <strong>{renderStats?.triangles?.toLocaleString() || 0}</strong>
          </span>
        )}

        <button
          onClick={() => setShowDevStats(!showDevStats)}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition border ${
            showDevStats ? 'bg-sky-950/60 border-sky-600 text-sky-300' : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
          title="Toggle Engine Diagnostics"
        >
          <Cpu className="w-3 h-3" />
          <span>Dev Stats</span>
        </button>

        <span className="px-1.5 py-0.5 rounded bg-[#0a0a0a] border border-[#1f1f1f] text-gray-300">
          {renderMode}
        </span>
      </div>
    </footer>
  );
}
