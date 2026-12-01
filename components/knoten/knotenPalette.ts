/** SVG hex palette for /knoten (never CSS var() in stroke/fill). */
export function knotenPalette(dark: boolean) {
  return dark
    ? {
        ink: "#E9EEF2",
        muted: "#9EA3A9",
        grid: "#1F2529",
        flaeche: "#121417",
        rust: "#F4A261",
        teal: "#3DB8B4",
        gray: "#9CA3AF",
        rot: "#FF7066",
        hatch: "#FF7066",
      }
    : {
        ink: "#101214",
        muted: "#43474C",
        grid: "#E4E4DC",
        flaeche: "#FFFFFF",
        rust: "#9E421C",
        teal: "#0F6E6B",
        gray: "#6B7280",
        rot: "#B71C1C",
        hatch: "#B71C1C",
      };
}

export type KnotenPalette = ReturnType<typeof knotenPalette>;