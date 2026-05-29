import React, { useRef, useState, useEffect } from "react";
import { ZoomIn, Lock, Unlock, Compass, Eye, Maximize2, ShieldAlert } from "lucide-react";
import { ZoomState, VisualFilters } from "../types";

interface MosaicCanvasProps {
  imageUrl: string;
  zoomState: ZoomState;
  setZoomState: (state: ZoomState) => void;
  filters: VisualFilters;
  isUnlocked: boolean;
  onHoverMove?: (x: number, y: number) => void;
  activePresetName: string;
}

export default function MosaicCanvas({
  imageUrl,
  zoomState,
  setZoomState,
  filters,
  isUnlocked,
  onHoverMove,
  activePresetName,
}: MosaicCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [internalCoords, setInternalCoords] = useState({ x: 0.5, y: 0.5 });
  const [imageLoaded, setImageLoaded] = useState(false);

  // Synchronize dynamic position with parent callbacks
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || zoomState.isLocked) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Boundaries check
    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));

    setInternalCoords({ x: clampedX, y: clampedY });
    if (onHoverMove) {
      onHoverMove(clampedX, clampedY);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!zoomState.isLocked) {
      setIsHovered(false);
    }
  };

  const handleContainerClick = () => {
    const newLock = !zoomState.isLocked;
    setZoomState({
      ...zoomState,
      isLocked: newLock,
      x: internalCoords.x,
      y: internalCoords.y,
    });
  };

  // Convert percentage to translation
  let transformStyle = "translate(0, 0) scale(1)";
  
  const currentLevel = zoomState.scale;
  const currentX = zoomState.isLocked ? zoomState.x : internalCoords.x;
  const currentY = zoomState.isLocked ? zoomState.y : internalCoords.y;

  if (isHovered || zoomState.isLocked) {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const moveX = (0.5 - currentX) * (currentLevel * rect.width);
      const moveY = (0.5 - currentY) * (currentLevel * rect.height);
      transformStyle = `translate(${moveX}px, ${moveY}px) scale(${currentLevel})`;
    } else {
      // Fallback
      const moveX = (0.5 - currentX) * (currentLevel * 480);
      const moveY = (0.5 - currentY) * (currentLevel * 480);
      transformStyle = `translate(${moveX}px, ${moveY}px) scale(${currentLevel})`;
    }
  }

  // Generate dynamic grid filter overlay
  const renderGridOverlay = () => {
    if (!filters.gridOverlay) return null;
    return (
      <div className="absolute inset-0 pointer-events-none z-10 grid grid-cols-12 grid-rows-12 opacity-20 transition-opacity">
        {Array.from({ length: 144 }).map((_, idx) => (
          <div
            key={idx}
            className="border-[0.5px] border-[#00daf3]/50 flex items-center justify-center font-mono text-[6px] text-[#00daf3]"
          >
            {isHovered && idx % 17 === 0 && (
              <span className="scale-75 select-none opacity-40">+{idx}</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  // Calculate simulated sub-tiles indexes
  const colIndex = Math.floor(currentX * 128);
  const rowIndex = Math.floor(currentY * 128);
  const sectorLabel = `Sector ${String.fromCharCode(65 + Math.floor(currentX * 26))}-${Math.floor(currentY * 99) + 1}`;

  return (
    <div className="relative w-full h-[65vh] md:h-[75vh] flex items-center justify-center bg-[#0e0e0f] border border-white/5 rounded-lg overflow-hidden select-none">
      
      {/* Background Holographic Safe Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}></div>

      {/* Top Floating Mini Status Info */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
        <span className="glass-pill px-2.5 py-1 text-[11px] font-mono text-white/70 flex items-center gap-1">
          <Eye className="h-3 w-3 text-cyan-400" />
          <span>Active: pic</span>
        </span>
        {zoomState.isLocked && (
          <span className="glass-pill px-2.5 py-1 text-[11px] font-mono text-amber-400 flex items-center gap-1 border border-amber-400/20 bg-amber-400/5">
            <Lock className="h-3 w-3" />
            <span>Target Frozen</span>
          </span>
        )}
      </div>

      {/* Interactive Canvas Stage */}
      <div
        ref={containerRef}
        id="zoom-container"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleContainerClick}
        className="relative w-full h-full flex items-center justify-center cursor-crosshair overflow-hidden"
      >
        {/* Loading Spinner */}
        {!imageLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0e0e0f] z-30">
            <div className="h-10 w-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 font-mono text-xs text-white/50 tracking-wider">INITIATING HIGH-RES ENGINE...</p>
          </div>
        )}

        {/* Real-Time Holographic Scanner Target Finder Circle */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* Horizontal Line */}
            <div 
              className="absolute h-[0.5px] bg-cyan-400/30 w-full left-0 transition-all duration-75"
              style={{ top: `${currentY * 100}%` }}
            ></div>
            {/* Vertical Line */}
            <div 
              className="absolute w-[0.5px] bg-cyan-400/30 h-full top-0 transition-all duration-75"
              style={{ left: `${currentX * 100}%` }}
            ></div>

            {/* Simulated Neon HUD Reticle */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 flex items-center justify-center transition-all duration-75"
              style={{
                left: `${currentX * 100}%`,
                top: `${currentY * 100}%`,
                width: "90px",
                height: "90px",
                boxShadow: "0 0 15px rgba(0,218,243,0.15)"
              }}
            >
              {/* Inner Crosshair Dot */}
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
              {/* Speed ticker line */}
              <div className="absolute inset-1 rounded-full border border-dashed border-cyan-400/20 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute -top-7 text-[8px] font-mono text-cyan-400 tracking-wider font-semibold whitespace-nowrap bg-[#0e0e0f]/80 px-1 py-0.5 rounded border border-white/5">
                X:{colIndex} Y:{rowIndex}
              </div>
            </div>
          </div>
        )}

        {/* Holographic Grids */}
        {renderGridOverlay()}

        {/* Main Artwork Image */}
        <img
          ref={imageRef}
          id="mosaic-image"
          src={imageUrl}
          alt="Infinite Mosaic Artwork"
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          className={`zoom-target animate-fade-in w-full h-full max-w-[92%] max-h-[92%] object-contain select-none transition-transform duration-150 ease-out will-change-transform ${
            filters.grayscale ? "grayscale" : ""
          } ${filters.sepia ? "sepia" : ""} ${
            filters.chromaticAberration ? "contrast-125 saturate-150 brightness-95" : ""
          }`}
          style={{
            transform: transformStyle,
            filter: filters.tintColor !== "none" ? `hue-rotate(${
              filters.tintColor === "rose" ? "320deg" : filters.tintColor === "cyan" ? "180deg" : "45deg"
            }) saturate(1.4)` : undefined
          }}
        />

        {/* Dynamic Instructional Banner overlay in bottom center */}
        <div 
          className={`instruction-overlay transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-85"
          }`}
          id="instruction"
        >
          {zoomState.isLocked ? (
            <span className="flex items-center gap-1.5 text-[#ffdada]">
              <Unlock className="h-3.5 w-3.5 animate-bounce" /> Click anywhere to unlock camera grid
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-cyan-200">
              <ZoomIn className="h-4.5 w-4.5 animate-pulse text-[#00daf3]" /> Hover to explore infinite detail • Click to static freeze
            </span>
          )}
        </div>
      </div>

      {/* Embedded Holographic Coordinate HUD Footer Panel */}
      <div className="absolute bottom-4 right-4 z-20 glass-panel px-4 py-2 rounded-md border border-white/10 flex items-center gap-4 text-xs font-mono select-none">
        <div>
          <span className="text-white/40 block text-[9px] uppercase tracking-widest">Co-ords</span>
          <span className="text-white font-medium">U:{(currentX * 100).toFixed(1)}% V:{(currentY * 100).toFixed(1)}%</span>
        </div>
        <div className="h-6 w-[1px] bg-white/10"></div>
        <div>
          <span className="text-white/40 block text-[9px] uppercase tracking-widest">Sector Grid</span>
          <span className="text-[#00daf3] font-semibold">{sectorLabel}</span>
        </div>
        <div className="h-6 w-[1px] bg-white/10"></div>
        <div>
          <span className="text-white/40 block text-[9px] uppercase tracking-widest">Tile Block</span>
          <span className="text-white font-medium">{colIndex}x{rowIndex}</span>
        </div>
      </div>
    </div>
  );
}
