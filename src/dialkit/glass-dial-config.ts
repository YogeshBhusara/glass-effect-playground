import type { DialConfig } from "dialkit";
import { defaultGlassSettings } from "../types/glass";

const d = defaultGlassSettings;

/** DialKit control schema — defaults match `defaultGlassSettings` */
export const glassDialConfig = {
  previewCount: [1, 1, 4, 1],
  shape: { type: "select", options: ["rectangle", "circle"] as const },
  size: {
    width: [d.width, 120, 480],
    height: [d.height, 80, 360],
    borderRadius: [d.borderRadius, 0, 80],
    circleSize: [d.circleSize, 80, 320],
  },
  background: {
    image: { type: "select", options: ["city", "nature", "workspace"] as const },
    brightness: [d.backgroundBrightness, 0.5, 1.4, 0.05],
  },
  optics: {
    blur: [d.blur, 4, 80],
    blurOpacity: [d.blurOpacity, 0, 1, 0.05],
    progressiveBlur: d.progressiveBlur,
    progressiveBlurMode: {
      type: "select",
      options: ["edge", "overlay", "bands"] as const,
    },
    chromaticAberration: d.chromaticAberration,
    chromaticStrength: [d.chromaticStrength, 0, 2, 0.05],
    chromaticBase: [d.chromaticBase, 0, 1, 0.05],
  },
  geometry: {
    bezelWidth: [d.bezelWidth, 0, 4, 0.5],
    glassThickness: [d.glassThickness, 0, 32],
    refractiveIndex: [d.refractiveIndex, 1, 2, 0.05],
    refractionLevel: [d.refractionLevel, 0, 1, 0.05],
    magnifyingScale: [d.magnifyingScale, 1, 1.15, 0.01],
  },
  theme: {
    glassColor: d.glassColor,
    glassBackgroundOpacity: [d.glassBackgroundOpacity, 0, 0.75, 0.01],
    pressedGlassOpacity: [d.pressedGlassOpacity, 0, 0.8, 0.01],
  },
  specular: {
    specularType: { type: "select", options: ["rim", "layered"] as const },
    specularOpacity: [d.specularOpacity, 0, 1, 0.05],
    specularThickness: [d.specularThickness, 0, 8, 0.5],
    specularBlur: [d.specularBlur, 0, 24],
    specularAngle: [d.specularAngle, 0, 360],
    specularSaturation: [d.specularSaturation, 0.5, 2, 0.05],
  },
  shadow: {
    shadowOpacity: [d.shadowOpacity, 0, 1, 0.05],
    shadowBlur: [d.shadowBlur, 0, 80],
    shadowOffsetX: [d.shadowOffsetX, -40, 40],
    shadowOffsetY: [d.shadowOffsetY, -40, 40],
  },
  interaction: {
    liquidEnabled: d.liquidEnabled,
    pressScale: [d.pressScale, 0.9, 1, 0.01],
    pressRefraction: [d.pressRefraction, 1, 2, 0.05],
    interactionSpeed: [d.interactionSpeed, 0.05, 0.6, 0.05],
  },
  icon: {
    showIcon: d.showIcon,
    iconOpacity: [d.iconOpacity, 0, 1, 0.05],
    iconScale: [d.iconScale, 0.5, 2, 0.05],
    iconColor: d.iconColor,
  },
  export: {
    cssClass: "glass",
  },
} satisfies DialConfig;

export type GlassDialValues = typeof glassDialConfig;
