import type { BackgroundImageId } from "../constants/background-images";

export type GlassShape = "circle" | "rectangle";
export type GlassTheme = "system" | "light" | "dark" | "custom";
export type SpecularType = "rim" | "layered";
export type ProgressiveBlurMode = "edge" | "overlay" | "bands";
export type CodeFormat = "css" | "html" | "combined";

export interface GlassSettings {
  shape: GlassShape;
  width: number;
  height: number;
  borderRadius: number;
  circleSize: number;

  bezelWidth: number;
  glassThickness: number;
  refractiveIndex: number;
  refractionLevel: number;
  magnifyingScale: number;

  blur: number;
  blurOpacity: number;
  progressiveBlur: boolean;
  progressiveBlurMode: ProgressiveBlurMode;
  chromaticAberration: boolean;
  chromaticStrength: number;
  chromaticBase: number;

  theme: GlassTheme;
  glassColor: string;
  glassBackgroundOpacity: number;
  pressedGlassOpacity: number;

  specularType: SpecularType;
  specularOpacity: number;
  specularThickness: number;
  specularBlur: number;
  specularAngle: number;
  specularSaturation: number;

  shadowOpacity: number;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;

  liquidEnabled: boolean;
  pressScale: number;
  pressRefraction: number;
  interactionSpeed: number;

  backgroundImage: BackgroundImageId;
  backgroundBrightness: number;

  showIcon: boolean;
  iconOpacity: number;
  iconScale: number;
  iconColor: string;
}

/** Tuned defaults for strong, readable glass over photo backgrounds */
export const defaultGlassSettings: GlassSettings = {
  shape: "rectangle",
  width: 300,
  height: 200,
  borderRadius: 28,
  circleSize: 168,

  bezelWidth: 1,
  glassThickness: 14,
  refractiveIndex: 1.52,
  refractionLevel: 0.42,
  magnifyingScale: 1.04,

  blur: 36,
  blurOpacity: 0.65,
  progressiveBlur: true,
  progressiveBlurMode: "edge",
  chromaticAberration: false,
  chromaticStrength: 0.35,
  chromaticBase: 0.12,

  theme: "dark",
  glassColor: "#ffffff",
  glassBackgroundOpacity: 0.14,
  pressedGlassOpacity: 0.22,

  specularType: "layered",
  specularOpacity: 0.7,
  specularThickness: 2.5,
  specularBlur: 3,
  specularAngle: 145,
  specularSaturation: 1.35,

  shadowOpacity: 0.28,
  shadowBlur: 48,
  shadowOffsetX: 0,
  shadowOffsetY: 18,

  liquidEnabled: true,
  pressScale: 0.98,
  pressRefraction: 1.12,
  interactionSpeed: 0.22,

  backgroundImage: "city",
  backgroundBrightness: 1,

  showIcon: true,
  iconOpacity: 0.95,
  iconScale: 1,
  iconColor: "#ffffff",
};

export const lightGlassPreset: Partial<GlassSettings> = {
  theme: "light",
  glassColor: "#ffffff",
  glassBackgroundOpacity: 0.42,
  pressedGlassOpacity: 0.52,
  blur: 40,
  blurOpacity: 0.55,
  specularOpacity: 0.85,
  specularAngle: 160,
  shadowOpacity: 0.18,
  iconColor: "#1c1c1e",
};

export const darkGlassPreset: Partial<GlassSettings> = {
  theme: "dark",
  glassColor: "#ffffff",
  glassBackgroundOpacity: 0.14,
  pressedGlassOpacity: 0.24,
  blur: 36,
  specularOpacity: 0.7,
  shadowOpacity: 0.3,
  iconColor: "#ffffff",
};
