import React, { useState } from "react";
import { PRESETS } from "./presets";
import { MosaicPreset, ZoomState, VisualFilters } from "./types";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MosaicCanvas from "./components/MosaicCanvas";
import CustomUpload from "./components/CustomUpload";

export default function App() {
  const [presetsList, setPresetsList] = useState<MosaicPreset[]>(PRESETS);
  const [activePresetId, setActivePresetId] = useState<string>(PRESETS[0].id);
  const [hoverCoords, setHoverCoords] = useState<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const [showCustomUpload, setShowCustomUpload] = useState<boolean>(false);

  // Track Zoom optics and scaling constraints
  const [zoomState, setZoomState] = useState<ZoomState>({
    x: 0.5,
    y: 0.48,
    isLocked: false,
    scale: 5.0, // default zoom magnification level
  });

  // Visual filter state
  const [filters, setFilters] = useState<VisualFilters>({
    grayscale: false,
    sepia: false,
    chromaticAberration: false,
    gridOverlay: true,
    neonHighlight: false,
    tintColor: "none",
  });

  const activePreset = presetsList.find((p) => p.id === activePresetId) || presetsList[0];

  const handleSelectPreset = (id: string) => {
    setActivePresetId(id);
    setShowCustomUpload(false); // hide upload view when selecting any image preset

    // Automatically reset zoom when switching image profiles
    setZoomState({
      x: 0.5,
      y: id === "crimson-chibi-vanguard" ? 0.48 : 0.5,
      isLocked: false,
      scale: 5.0,
    });
  };

  const handleHoverMove = (x: number, y: number) => {
    setHoverCoords({ x, y });
  };

  const handleCustomMosaicCreated = (newPreset: MosaicPreset) => {
    // Add the new dynamic custom preset
    setPresetsList((prev) => [...prev, newPreset]);
    setActivePresetId(newPreset.id);
    setShowCustomUpload(false);
    
    // Reset zoom for the newly uploaded layout
    setZoomState({
      x: 0.5,
      y: 0.5,
      isLocked: false,
      scale: 5.0,
    });
  };

  return (
    <div className="min-h-screen bg-surface-dim text-on-surface flex flex-col font-sans transition-colors duration-200">
      {/* Universal Sticky Header Navigation */}
      <Header
        presets={presetsList}
        activePresetId={activePresetId}
        onSelectPreset={handleSelectPreset}
        onUploadClick={() => setShowCustomUpload(!showCustomUpload)}
        showCustomUpload={showCustomUpload}
      />

      {/* Main Screen Layout Container */}
      <div className="flex-1 flex flex-col lg:flex-row h-full">
        {/* Playfield Area / Main interactive focus */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 flex flex-col justify-center items-center space-y-4">
          <div className="w-full max-w-5xl space-y-4">
            {showCustomUpload ? (
              <CustomUpload 
                onMosaicCreated={handleCustomMosaicCreated}
                onCancel={() => setShowCustomUpload(false)}
              />
            ) : (
              <>
                <MosaicCanvas
                  imageUrl={activePreset.imageUrl}
                  zoomState={zoomState}
                  setZoomState={setZoomState}
                  filters={filters}
                  isUnlocked={!zoomState.isLocked}
                  onHoverMove={handleHoverMove}
                  activePresetName={activePreset.name}
                />

                {/* Extra micro controls row */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 px-1 font-mono text-[11px] text-white/45">
                  <p className="flex items-center gap-1.5 leading-none">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span>OPTICS RATIO: {activePreset.aspectRatio} • GRID BLOCK: {activePreset.dimensions}</span>
                  </p>
                  <span>TIME UTC: {new Date().toISOString().substring(11, 19)}</span>
                </div>
              </>
            )}
          </div>
        </main>

        {/* Global HUD Optics & Filters Sidebar Container */}
        <Sidebar
          zoomState={zoomState}
          setZoomState={setZoomState}
          filters={filters}
          setFilters={setFilters}
        />
      </div>
    </div>
  );
}
