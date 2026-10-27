import type { GlassSettings } from "../../types/glass";

export interface GlassLayout {
  centerX: number;
  centerY: number;
  width: number;
  height: number;
}

/** Normalized 0–1 centers for preview (y = 0 top) */
export function computeGlassLayouts(
  count: number,
  settings: GlassSettings,
  areaWidth: number,
  areaHeight: number,
): GlassLayout[] {
  const w =
    settings.shape === "circle" ? settings.circleSize : settings.width;
  const h =
    settings.shape === "circle" ? settings.circleSize : settings.height;

  const gap = 32;
  const totalW = count * w + (count - 1) * gap;
  const startX = (areaWidth - totalW) / 2 + w / 2;
  const cy = areaHeight / 2;

  return Array.from({ length: count }, (_, i) => ({
    centerX: (startX + i * (w + gap)) / areaWidth,
    centerY: cy / areaHeight,
    width: w,
    height: h,
  }));
}

export function hitTestGlass(
  layouts: GlassLayout[],
  settings: GlassSettings,
  nx: number,
  ny: number,
  areaWidth: number,
  areaHeight: number,
): number {
  const px = nx * areaWidth;
  const py = ny * areaHeight;

  for (let i = layouts.length - 1; i >= 0; i--) {
    const L = layouts[i];
    const cx = L.centerX * areaWidth;
    const cy = L.centerY * areaHeight;
    const lx = px - cx;
    const ly = py - cy;

    if (settings.shape === "circle") {
      const r = settings.circleSize / 2;
      if (lx * lx + ly * ly <= r * r) return i;
    } else {
      const hw = settings.width / 2;
      const hh = settings.height / 2;
      if (Math.abs(lx) <= hw && Math.abs(ly) <= hh) return i;
    }
  }
  return -1;
}
