import type { GlassSettings } from "../../types/glass";

function hexToRgb(hex: string): [number, number, number] {
  const n = hex.replace("#", "");
  const full =
    n.length === 3
      ? n
          .split("")
          .map((c) => c + c)
          .join("")
      : n;
  const v = parseInt(full, 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

export interface GlassUniforms {
  halfW: number;
  halfH: number;
  cornerRadius: number;
  isCircle: number;
  refraction: number;
  edgeWidth: number;
  cursorBoost: number;
  chromatic: number;
  blur: number;
  frost: number;
  tint: [number, number, number];
  tintOpacity: number;
  specular: number;
  specularAngle: number;
  rimLight: number;
}

export function mapSettingsToUniforms(settings: GlassSettings): GlassUniforms {
  const halfW =
    settings.shape === "circle"
      ? settings.circleSize / 2
      : settings.width / 2;
  const halfH =
    settings.shape === "circle"
      ? settings.circleSize / 2
      : settings.height / 2;

  return {
    halfW,
    halfH,
    cornerRadius: settings.borderRadius,
    isCircle: settings.shape === "circle" ? 1 : 0,
    refraction:
      settings.refractionLevel * 1.45 +
      (settings.refractiveIndex - 1) * 1.1,
    edgeWidth: Math.max(12, settings.glassThickness * 2.2),
    cursorBoost: settings.liquidEnabled ? 0.75 + settings.refractionLevel * 0.5 : 0,
    chromatic: settings.chromaticAberration
      ? settings.chromaticStrength * (0.08 + settings.chromaticBase * 0.12)
      : settings.chromaticStrength * 0.02 * settings.refractionLevel,
    blur: settings.blur * settings.magnifyingScale,
    frost: Math.min(
      0.5,
      settings.glassBackgroundOpacity * 1.4 + settings.blurOpacity * 0.22,
    ),
    tint: hexToRgb(settings.glassColor),
    tintOpacity: settings.glassBackgroundOpacity * 1.6,
    specular: settings.specularOpacity * (0.4 + settings.specularThickness * 0.08),
    specularAngle: (settings.specularAngle * Math.PI) / 180,
    rimLight: settings.specularOpacity * 0.35,
  };
}
