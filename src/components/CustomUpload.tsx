import React, { useState, useRef } from "react";
import { Upload, Check, ImageIcon, Cpu, AlertCircle, Play } from "lucide-react";
import { MosaicPreset } from "../types";

interface CustomUploadProps {
  onMosaicCreated: (preset: MosaicPreset) => void;
  onCancel: () => void;
}

export default function CustomUpload({ onMosaicCreated, onCancel }: CustomUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [density, setDensity] = useState<number>(128);
  const [subTileStyle, setSubTileStyle] = useState<string>("anime");
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [synthesizeStep, setSynthesizeStep] = useState<string>("");
  const [synthesizeProgress, setSynthesizeProgress] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileSelected(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Invalid file format. Please upload an image file (PNG, JPEG, WebP, etc.).");
      return;
    }
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const startSynthesis = () => {
    if (!previewUrl || !selectedFile) return;

    setIsSynthesizing(true);
    setSynthesizeProgress(0);

    const steps = [
      "Analyzing image luminance and color density...",
      "Generating high-resolution tiling grid coordinates...",
      "Matching structural sub-pixel regions with target models...",
      "Embedding tiny holographic sub-tiles into the matrix...",
      "Resolving visual pixel boundaries and alpha-channels...",
      "Finalizing deep-zoom mosaic data structures..."
    ];

    let currentStepIdx = 0;
    
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setSynthesizeStep(steps[currentStepIdx]);
        setSynthesizeProgress((prev) => Math.min(prev + 16.5, 100));
        currentStepIdx++;
      } else {
        clearInterval(interval);
        setSynthesizeProgress(100);
        setTimeout(() => {
          const customPreset: MosaicPreset = {
            id: `custom-preset-${Date.now()}`,
            name: "pic",
            description: `A custom user-defined Infuriates fractal mosaic generated with a density of ${density}x${density} micro-tiles.`,
            imageUrl: previewUrl,
            creator: "User Space Upload",
            releaseDate: new Date().toISOString().split("T")[0],
            tags: ["Custom Upload", `${subTileStyle.toUpperCase()} Mode`],
            dimensions: `${density * 64} x ${density * 64} px`,
            aspectRatio: "Variable Aspect Ratio",
            compositionType: `Simulated Recursive ${subTileStyle.toUpperCase()} Matrix`,
            colorSpectrum: ["#131314", "#00DAF3", "#FFB3B5", "#F2F2F2", "#3B494C"]
          };
          onMosaicCreated(customPreset);
          setIsSynthesizing(false);
        }, 600);
      }
    }, 400);
  };

  return (
    <div className="w-full flex justify-center py-6 px-4">
      <div className="w-full max-w-2xl bg-surface-container rounded-lg border border-white/5 p-6 md:p-8 space-y-6">
        
        {/* Title */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-neutral-900 rounded-md border border-white/10 text-cyan-400">
              <Cpu className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-white">Infuriates Generator</h2>
              <p className="text-xs text-white/50 font-mono">Convert any photograph into an interactive coordinates-zoomable Infuriates mosaic.</p>
            </div>
          </div>
          <button 
            onClick={onCancel}
            className="p-1 px-2.5 py-1 text-xs font-mono text-white/40 hover:text-white hover:bg-white/5 rounded-md border border-white/5 select-none"
          >
            Cancel
          </button>
        </div>

        {isSynthesizing ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-6">
            <div className="relative h-16 w-16 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-dashed border-cyan-400/20 rounded-full animate-[spin_12s_linear_infinite]"></div>
              <div className="absolute inset-2 border-2 border-cyan-400 rounded-full border-t-transparent animate-spin"></div>
              <Cpu className="h-6 w-6 text-cyan-400 animate-pulse" />
            </div>

            <div className="w-full max-w-md text-center space-y-3">
              <p className="font-mono text-xs text-cyan-400 uppercase tracking-widest animate-pulse font-semibold">Infuriates Engine active</p>
              <p className="font-sans text-sm text-white/85 font-medium min-h-[24px]">{synthesizeStep}</p>
              
              <div className="w-full bg-[#0e0e0f] h-2.5 rounded-full overflow-hidden border border-white/5 relative">
                <div 
                  className="bg-gradient-to-r from-cyan-400 to-[#00daf3] h-full transition-all duration-300 shadow-md shadow-cyan-400/20"
                  style={{ width: `${synthesizeProgress}%` }}
                ></div>
              </div>
              <span className="font-mono text-[11px] text-white/40">{Math.round(synthesizeProgress)}% COMPLETED</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left Side File Drop zone */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`flex-1 min-h-[220px] rounded-lg border-2 border-dashed text-center flex flex-col justify-center items-center p-6 cursor-pointer transition-all ${
                  dragActive 
                    ? "border-cyan-400 bg-cyan-400/5 shadow-md shadow-cyan-400/5 text-white" 
                    : previewUrl 
                      ? "border-emerald-500/50 bg-[#0e0e0f] text-white" 
                      : "border-white/10 hover:border-cyan-400/40 hover:bg-white/[0.01]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {previewUrl ? (
                  <div className="space-y-3 relative group w-full max-w-[190px]">
                    <img 
                      src={previewUrl} 
                      alt="Upload preview" 
                      className="rounded border border-white/15 max-h-[140px] w-full object-contain shadow-lg mx-auto" 
                    />
                    <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 py-1 px-2 rounded font-mono border border-emerald-500/20">
                      <Check className="h-3.5 w-3.5" /> File Loaded Successfully
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-white/60">
                    <div className="mx-auto w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center">
                      <Upload className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/90">
                        Drag & drop file or <span className="text-cyan-400 underline">browse</span>
                      </p>
                      <p className="text-[11px] font-mono mt-1 text-white/45">PNG, JPG, WEBP, or SVG • Max 15MB</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Settings Panel */}
            <div className="md:col-span-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Density Setup */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60">Density Partition</label>
                  <div className="bg-neutral-950/60 p-2.5 rounded border border-white/5 space-y-2">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-white/40">GRID RESOLUTION</span>
                      <span className="text-cyan-400 font-semibold">{density} x {density} tiles</span>
                    </div>
                    <input 
                      type="range" 
                      min="64" 
                      max="256" 
                      step="64"
                      value={density} 
                      onChange={(e) => setDensity(Number(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer bg-neutral-800" 
                    />
                  </div>
                </div>

                {/* Subtile Style Seed Selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60">Core Style</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "anime", name: "Chibi Anime" },
                      { id: "geometry", name: "Minimalist Curve" }
                    ].map((style) => (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setSubTileStyle(style.id)}
                        className={`p-2 rounded border text-left text-xs transition duration-200 ${
                          subTileStyle === style.id
                            ? "bg-[#c3f5ff]/5 border-cyan-400 text-white"
                            : "bg-neutral-900/60 border-white/5 text-white/60 hover:border-white/10"
                        }`}
                      >
                        <div className="font-medium">{style.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                disabled={!previewUrl}
                onClick={startSynthesis}
                className={`w-full py-2.5 rounded-md flex items-center justify-center cursor-pointer transition ${
                  previewUrl 
                    ? "bg-[#00e5ff] text-[#001f24] hover:bg-cyan-300 shadow-md shadow-cyan-300/10" 
                    : "bg-white/5 text-white/30 border border-white/5 cursor-not-allowed"
                }`}
              >
                <Play className="h-4 w-4 fill-current" />
              </button>
            </div>
          </div>
        )}

        <div className="bg-neutral-900/50 p-3 rounded-md border border-white/5 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-[11px] font-mono text-white/50 leading-relaxed">
            <strong>Client-Side Engine:</strong> Uploaded photos are buffered locally inside your browser memory for safe, real-time fractal interaction.
          </p>
        </div>

      </div>
    </div>
  );
}
