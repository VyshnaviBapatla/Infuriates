import React from "react";
import { Layers, Library, Upload } from "lucide-react";
import { MosaicPreset } from "../types";

interface HeaderProps {
  presets: MosaicPreset[];
  activePresetId: string;
  onSelectPreset: (id: string) => void;
  onUploadClick: () => void;
  showCustomUpload: boolean;
}

export default function Header({
  presets,
  activePresetId,
  onSelectPreset,
  onUploadClick,
  showCustomUpload,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 overflow-hidden rounded-md border border-white/10 bg-neutral-900 shadow-md">
          <img 
            src="/src/assets/images/infuriates_logo_1780041207290.png" 
            alt="Infuriates Logo" 
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover scale-110"
          />
        </div>
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5 leading-none">
            Infuriates
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Upload Custom CTA */}
        <button
          onClick={onUploadClick}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md shadow-md border font-medium cursor-pointer transition-all duration-200 ${
            showCustomUpload
              ? "bg-[#ffb3b5] border-[#ffb3b5] text-[#40000c]"
              : "bg-surface-container-highest border-white/10 text-white hover:bg-neutral-800"
          }`}
        >
          <Upload className="h-3.5 w-3.5" />
          <span>Upload Custom</span>
        </button>
      </div>
    </header>
  );
}
