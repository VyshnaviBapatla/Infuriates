import { MosaicPreset, InterestPoint } from "./types";

export const PRESETS: MosaicPreset[] = [
  {
    id: "crimson-chibi-vanguard",
    name: "Infuriates",
    description: "An intricate micro-mosaic consisting of thousands of miniature anime-girl tiles representing the dualism of structural order and cute expressionism. Hovering expands the deep visual details within any singular tile.",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uiZivsJqUjN5F8Xl-af_ja7bhIgp1JSdWch0x8JKz29qkwLq97S0kOUEO8QZYvzl2oD-wZ3ZXTekTWcA7pwGLKvdqxokbSAygsnRdJTkaHFs_YtHsX634SPTwkaNl6vh6JBGVHoZu39drRoRofJ26CXz_XzERzfwNGkQfmNP-HDz3yr4FV0v5iaYD3VPMaYrihsu6OYwRWZNCJpCQBnSbWM7uEPZeVeRLJw01dJC2wRFpGw4toya__PmA",
    creator: "Vanguard Labs",
    releaseDate: "2026-05-12",
    tags: ["Anime", "Mosaic", "Crimson", "Fractal"],
    dimensions: "16384 x 16384 px",
    aspectRatio: "1:1 Square",
    compositionType: "Multi-layered Grid Fractal",
    colorSpectrum: ["#141415", "#DE0541", "#FFDADA", "#00E5FF", "#FFFFFF"]
  }
];

export const POINTS_OF_INTEREST: Record<string, InterestPoint[]> = {
  "crimson-chibi-vanguard": [
    {
      id: "chibi-vanguard-center",
      name: "The Pouting Chibi",
      x: 0.50,
      y: 0.48,
      description: "The core focus of the mosaic—featuring dual clenched fists, glowing red hairbands, and an endearing determined pout profile.",
      sector: "Sector C-14",
      zoomFactor: 5.5
    },
    {
      id: "red-tie-vortex",
      name: "The Crimson Silk Knot",
      x: 0.48,
      y: 0.65,
      description: "An incredible alignment where thousands of tiny pouting tiles transition color tone perfectly to shape the flow of the vibrant red necktie.",
      sector: "Sector D-19",
      zoomFactor: 5.0
    },
    {
      id: "left-fist-matrix",
      name: "The Armored Gauntlet",
      x: 0.41,
      y: 0.60,
      description: "A concentration of dark shaded micro-tiles outlining the left sleeve and forearm cuff, creating a sturdy silhouette under zoom.",
      sector: "Sector B-17",
      zoomFactor: 6.0
    },
    {
      id: "upper-grid-canopy",
      name: "Infinite Sky Pattern",
      x: 0.15,
      y: 0.15,
      description: "A perfect representation of the background wallpaper. Zooming reveals the exact same chibi character nested recursively as a base component pattern.",
      sector: "Sector A-3",
      zoomFactor: 4.5
    }
  ]
};
