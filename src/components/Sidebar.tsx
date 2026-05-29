import React from "react";
import { Sliders, RefreshCw, Lock } from "lucide-react";
import { ZoomState, VisualFilters } from "../types";

interface SidebarProps {
  zoomState: ZoomState;
  setZoomState: (state: ZoomState) => void;
  filters: VisualFilters;
  setFilters: (filters: VisualFilters) => void;
}

export default function Sidebar({
  zoomState,
  setZoomState,
  filters,
  setFilters,
}: SidebarProps) {
  const toggleGrayscale = () => setFilters({ ...filters, grayscale: !filters.grayscale });
  const toggleGrid = () => setFilters({ ...filters, gridOverlay: !filters.gridOverlay });
  const toggleChromatic = () => setFilters({ ...filters, chromaticAberration: !filters.chromaticAberration });
  const handleTintChange = (tint: string) => setFilters({ ...filters, tintColor: tint });

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setZoomState({ ...zoomState, scale: Number(e.target.value) });
  };

  const handleResetZoom = () => {
    setZoomState({
      isLocked: false,
      x: 0.5,
      y: 0.5,
      scale: 5,
    });
  };

  return (
    <aside className="w-full lg:w-[360px] bg-surface-container shrink-0 border-t lg:border-t-0 lg:border-l border-white/5 p-6 space-y-6 overflow-y-auto lg:h-[calc(100vh-80px)] select-none">
      {/* Advanced Fine Tuning Controls & Optics */}
      <div className="space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-wider text-white/50 flex items-center gap-1.5 font-semibold">
          <Sliders className="h-3.5 w-3.5 text-cyan-400" /> Optics & Filters
        </h3>

        {/* Zoom Slider */}
        <div className="space-y-1.5 bg-[#0e0e0f]/50 p-3 rounded border border-white/5">
          <div className="flex items-center justify-between pr-0.5">
            <span className="text-[11px] font-mono text-white/45">ZOOM FACTOR</span>
            <span className="text-xs font-mono font-bold text-[#00daf3]">{zoomState.scale.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="12.0"
            step="0.5"
            value={zoomState.scale}
            onChange={handleZoomChange}
            className="w-full accent-cyan-400 cursor-pointer bg-neutral-800"
          />
          <div className="flex justify-between text-[10px] font-mono text-white/30 px-0.5 pt-1">
            <span>Wide (2x)</span>
            {zoomState.isLocked ? (
              <span className="text-amber-400 font-semibold uppercase text-[9px] flex items-center gap-0.5">
                <Lock className="h-2.5 w-2.5 animate-pulse" /> Locked
              </span>
            ) : (
              <span className="text-white/20 font-medium">Automatic Hover</span>
            )}
            <span>Infinite (12x)</span>
          </div>
        </div>

        {/* Quick Toggles */}
        <div className="grid grid-cols-2 gap-2">
          {/* Grayscale Toggle */}
          <button
            onClick={toggleGrayscale}
            className={`p-2.5 rounded border text-xs font-mono flex items-center justify-between cursor-pointer transition ${
              filters.grayscale
                ? "bg-[#00daf3]/5 border-cyan-400 text-white"
                : "bg-[#0e0e0f]/50 border-white/5 hover:border-white/10 text-white/60 hover:text-white"
            }`}
          >
            <span>GRAYSCALE</span>
            <span className={`inline-block w-2 h-2 rounded-full ${filters.grayscale ? "bg-[#00daf3]" : "bg-neutral-800"}`}></span>
          </button>

          {/* Grid Overlay Toggle */}
          <button
            onClick={toggleGrid}
            className={`p-2.5 rounded border text-xs font-mono flex items-center justify-between cursor-pointer transition ${
              filters.gridOverlay
                ? "bg-[#00daf3]/5 border-cyan-400 text-white"
                : "bg-[#0e0e0f]/50 border-white/5 hover:border-white/10 text-white/60 hover:text-white"
            }`}
          >
            <span>SPECTRUM GRID</span>
            <span className={`inline-block w-2 h-2 rounded-full ${filters.gridOverlay ? "bg-[#00daf3]" : "bg-neutral-800"}`}></span>
          </button>

          {/* Contrast Gain */}
          <button
            onClick={toggleChromatic}
            className={`p-2.5 rounded border text-xs font-mono flex items-center justify-between cursor-pointer transition ${
              filters.chromaticAberration
                ? "bg-[#00daf3]/5 border-cyan-400 text-white"
                : "bg-[#0e0e0f]/50 border-white/5 hover:border-white/10 text-white/60 hover:text-white"
            }`}
          >
            <span>CONTRAST GAIN</span>
            <span className={`inline-block w-2 h-2 rounded-full ${filters.chromaticAberration ? "bg-[#00daf3]" : "bg-neutral-800"}`}></span>
          </button>

          {/* Reset Zoom Button */}
          <button
            onClick={handleResetZoom}
            className="p-2.5 rounded border border-white/5 bg-[#0e0e0f]/50 text-xs font-mono text-white/60 hover:bg-neutral-900 hover:text-white flex items-center justify-between cursor-pointer transition"
          >
            <span>RESET LENS</span>
            <RefreshCw className="h-3 w-3" />
          </button>
        </div>

        {/* Tint Spectrogram Matrix */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-white/45 uppercase tracking-wider block">Spectrum Filter Tint Preset</span>
          <div className="flex gap-2 bg-[#0e0e0f]/40 p-2 rounded border border-white/5">
            {[
              { id: "none", name: "RAW", bg: "bg-neutral-700" },
              { id: "amber", name: "AMB", bg: "bg-amber-500" },
              { id: "cyan", name: "CYAN", bg: "bg-[#00daf3]" },
              { id: "rose", name: "ROSE", bg: "bg-[#de0541]" },
            ].map((tint) => (
              <button
                key={tint.id}
                onClick={() => handleTintChange(tint.id)}
                className={`flex-1 py-1 text-[10px] font-mono rounded border transition cursor-pointer ${
                  filters.tintColor === tint.id
                    ? "bg-[#00daf3]/10 border-cyan-400 text-white"
                    : "bg-neutral-950/60 border-white/5 text-white/40 hover:text-white/80"
                }`}
              >
                <span className={`inline-block w-1.5 h-1.5 rounded-full ${tint.bg} mr-1.5`}></span>
                {tint.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
