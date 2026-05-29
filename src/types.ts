export interface MosaicPreset {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  creator: string;
  releaseDate: string;
  tags: string[];
  dimensions: string;
  aspectRatio: string;
  compositionType: string;
  colorSpectrum: string[];
}

export interface InterestPoint {
  id: string;
  name: string;
  x: number; // percentage 0 to 1
  y: number; // percentage 0 to 1
  description: string;
  sector: string;
  zoomFactor: number;
}

export interface ZoomState {
  x: number; // Percentage center 0 to 1
  y: number; // Percentage center 0 to 1
  isLocked: boolean;
  scale: number;
}

export interface VisualFilters {
  grayscale: boolean;
  sepia: boolean;
  chromaticAberration: boolean;
  gridOverlay: boolean;
  neonHighlight: boolean;
  tintColor: string; // 'none' | 'amber' | 'cyan' | 'rose'
}
