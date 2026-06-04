import type { GlassSettings } from "../types/glass";

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbaFromHex(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${Math.min(1, Math.max(0, alpha)).toFixed(3)})`;
}

function getDimensions(settings: GlassSettings): {
  width: number;
  height: number;
  borderRadius: string;
} {
  if (settings.shape === "circle") {
    const size = settings.circleSize;
    return { width: size, height: size, borderRadius: "50%" };
  }
  return {
    width: settings.width,
    height: settings.height,
    borderRadius: `${settings.borderRadius}px`,
  };
}

/** Maps refractive index (≈1.0–2.0) to backdrop saturation boost */
function getSaturate(settings: GlassSettings): number {
  const fromRefraction = 1 + settings.refractionLevel * 1.1;
  const fromIndex = 1 + (settings.refractiveIndex - 1) * 1.8;
  return Number(((fromRefraction + fromIndex) / 2).toFixed(2));
}

function getContrast(settings: GlassSettings): number {
  return Number((1 + settings.refractionLevel * 0.12).toFixed(2));
}

function getBrightness(settings: GlassSettings): number {
  return Number((0.92 + settings.magnifyingScale * 0.08).toFixed(2));
}

function getFrostBackground(settings: GlassSettings): string {
  const a = settings.glassBackgroundOpacity;
  const c = settings.glassColor;
  const angle = settings.specularAngle;
  return [
    `linear-gradient(${angle}deg,`,
    `${rgbaFromHex(c, a * 1.35)} 0%,`,
    `${rgbaFromHex(c, a)} 38%,`,
    `${rgbaFromHex(c, a * 0.55)} 100%)`,
  ].join(" ");
}

function getRimHighlight(settings: GlassSettings): string {
  const o = settings.specularOpacity;
  const t = settings.specularThickness;
  const angle = settings.specularAngle;
  if (settings.specularType === "rim") {
    return `linear-gradient(${angle}deg, rgba(255,255,255,${(o * 0.95).toFixed(2)}) 0%, rgba(255,255,255,${(o * 0.2).toFixed(2)}) ${8 + t * 2}%, transparent ${22 + t * 4}%)`;
  }
  return [
    `linear-gradient(${angle}deg, rgba(255,255,255,${(o * 0.9).toFixed(2)}) 0%, rgba(255,255,255,${(o * 0.22).toFixed(2)}) ${6 + t}%, transparent ${28 + t * 3}%)`,
    `,linear-gradient(${angle + 160}deg, rgba(255,255,255,${(o * 0.14).toFixed(2)}) 0%, transparent 52%)`,
  ].join("");
}

function getEdgeVignette(settings: GlassSettings): string {
  return `radial-gradient(ellipse 100% 95% at 50% 52%, transparent 42%, rgba(0,0,0,${(settings.refractionLevel * 0.14).toFixed(2)}) 100%)`;
}

function getProgressiveFrost(settings: GlassSettings): string | null {
  if (!settings.progressiveBlur) return null;
  const a = settings.blurOpacity * 0.22;
  switch (settings.progressiveBlurMode) {
    case "overlay":
      return `radial-gradient(ellipse 75% 65% at 50% 28%, ${rgbaFromHex(settings.glassColor, a)} 0%, transparent 72%)`;
    case "bands":
      return `linear-gradient(180deg, transparent 0%, ${rgbaFromHex(settings.glassColor, a * 0.6)} 22%, transparent 44%, ${rgbaFromHex(settings.glassColor, a * 0.5)} 66%, transparent 88%)`;
    case "edge":
    default:
      return `radial-gradient(ellipse 88% 78% at 50% 48%, ${rgbaFromHex(settings.glassColor, a * 1.1)} 0%, transparent 68%)`;
  }
}

function getChromaticFilter(settings: GlassSettings): string {
  if (!settings.chromaticAberration || settings.chromaticStrength <= 0) {
    return "none";
  }
  const b = settings.chromaticBase;
  const s = settings.chromaticStrength;
  return `drop-shadow(${b}px 0 ${s}px rgba(255,70,90,0.45)) drop-shadow(-${b}px 0 ${s}px rgba(60,130,255,0.45))`;
}

function getInsetDepth(settings: GlassSettings): string {
  const t = settings.glassThickness;
  const r = settings.refractionLevel;
  const top = Math.round(t * 0.35);
  const glow = Math.round(t * settings.refractionLevel);
  return [
    `inset 0 1px 0 0 rgba(255,255,255,${(0.35 + r * 0.25).toFixed(2)})`,
    `inset 0 -1px 0 0 rgba(0,0,0,${(0.06 + r * 0.08).toFixed(2)})`,
    `inset 0 ${top}px ${glow}px rgba(255,255,255,${(r * 0.18).toFixed(2)})`,
    `inset 0 -${Math.round(t * 0.4)}px ${Math.round(t * 0.8)}px rgba(0,0,0,${(r * 0.1).toFixed(2)})`,
  ].join(", ");
}

export function buildGlassCssVariables(
  settings: GlassSettings,
): Record<string, string> {
  const dims = getDimensions(settings);
  const pressedTint = rgbaFromHex(
    settings.glassColor,
    settings.pressedGlassOpacity,
  );
  const progressive = getProgressiveFrost(settings);
  const vignette = getEdgeVignette(settings);
  const afterLayers = progressive
    ? `${vignette}, ${progressive}`
    : vignette;
  const afterOpacity = settings.progressiveBlur
    ? settings.blurOpacity
    : 0.55;

  return {
    "--glass-width": `${dims.width}px`,
    "--glass-height": `${dims.height}px`,
    "--glass-radius": dims.borderRadius,
    "--glass-blur": `${settings.blur}px`,
    "--glass-saturate": String(getSaturate(settings)),
    "--glass-brightness": String(getBrightness(settings)),
    "--glass-contrast": String(getContrast(settings)),
    "--glass-bg": getFrostBackground(settings),
    "--glass-bg-pressed": pressedTint,
    "--glass-border": rgbaFromHex(settings.glassColor, 0.22),
    "--glass-border-glow": rgbaFromHex(settings.glassColor, 0.45),
    "--glass-bezel": `${settings.bezelWidth}px`,
    "--glass-inset-depth": getInsetDepth(settings),
    "--glass-shadow": `${settings.shadowOffsetX}px ${settings.shadowOffsetY}px ${settings.shadowBlur}px rgba(0,0,0,${settings.shadowOpacity})`,
    "--glass-shadow-ambient": `0 2px 8px rgba(0,0,0,${(settings.shadowOpacity * 0.35).toFixed(2)})`,
    "--glass-rim": getRimHighlight(settings),
    "--glass-rim-blur": `${settings.specularBlur}px`,
    "--glass-rim-saturate": String(settings.specularSaturation),
    "--glass-after-layers": afterLayers,
    "--glass-after-opacity": String(afterOpacity),
    "--glass-chromatic": getChromaticFilter(settings),
    "--glass-press-scale": String(settings.pressScale),
    "--glass-press-blur-mult": String(settings.pressRefraction),
    "--glass-transition": `${settings.interactionSpeed}s cubic-bezier(0.33, 1, 0.68, 1)`,
  };
}

export const GLASS_BASE_CSS = `/* Premium glass UI — paste into your stylesheet */
.glass {
  appearance: none;
  -webkit-appearance: none;
  margin: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--glass-width);
  height: var(--glass-height);
  border-radius: var(--glass-radius);
  border: var(--glass-bezel) solid var(--glass-border);
  background: var(--glass-bg);
  box-shadow:
    var(--glass-shadow),
    var(--glass-shadow-ambient),
    var(--glass-inset-depth),
    0 0 0 0.5px var(--glass-border-glow);
  backdrop-filter:
    blur(var(--glass-blur))
    saturate(var(--glass-saturate))
    brightness(var(--glass-brightness))
    contrast(var(--glass-contrast));
  -webkit-backdrop-filter:
    blur(var(--glass-blur))
    saturate(var(--glass-saturate))
    brightness(var(--glass-brightness))
    contrast(var(--glass-contrast));
  overflow: hidden;
  isolation: isolate;
  -webkit-font-smoothing: antialiased;
  transition:
    transform var(--glass-transition),
    background var(--glass-transition),
    box-shadow var(--glass-transition),
    backdrop-filter var(--glass-transition),
    -webkit-backdrop-filter var(--glass-transition);
}

/* Top specular rim + optional chromatic fringe */
.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--glass-rim);
  opacity: 1;
  filter: blur(var(--glass-rim-blur)) saturate(var(--glass-rim-saturate));
  pointer-events: none;
  z-index: 1;
  mix-blend-mode: overlay;
}

/* Edge depth + progressive central frost */
.glass::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--glass-after-layers);
  opacity: var(--glass-after-opacity);
  filter: var(--glass-chromatic);
  pointer-events: none;
  z-index: 0;
  mix-blend-mode: soft-light;
}

.glass:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 3px;
}

.glass:active,
.glass.is-pressed {
  transform: scale(var(--glass-press-scale));
  background: linear-gradient(
      145deg,
      var(--glass-bg-pressed) 0%,
      var(--glass-bg) 100%
    );
  backdrop-filter:
    blur(calc(var(--glass-blur) * var(--glass-press-blur-mult)))
    saturate(var(--glass-saturate))
    brightness(calc(var(--glass-brightness) * 0.98))
    contrast(var(--glass-contrast));
  -webkit-backdrop-filter:
    blur(calc(var(--glass-blur) * var(--glass-press-blur-mult)))
    saturate(var(--glass-saturate))
    brightness(calc(var(--glass-brightness) * 0.98))
    contrast(var(--glass-contrast));
}

.glass__content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 20px;
  text-align: center;
}

.glass__icon {
  flex-shrink: 0;
}

.glass__label {
  letter-spacing: 0.01em;
}`;

function replaceClassNames(css: string, className: string): string {
  return css
    .replace(/\.glass\b/g, `.${className}`)
    .replace(/\.glass__/g, `.${className}__`);
}

export function generateContentCss(
  settings: GlassSettings,
  className: string,
): string {
  return `
.${className}__content {
  color: ${settings.iconColor};
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;
  font-size: 14px;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0,0,0,0.35);
}

.${className}__icon {
  opacity: ${settings.iconOpacity};
  transform: scale(${settings.iconScale});
  color: ${settings.iconColor};
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
}

.${className}__label {
  opacity: 0.92;
}`;
}

export function generateCssBlock(
  settings: GlassSettings,
  className = "glass",
): string {
  const vars = buildGlassCssVariables(settings);
  const varLines = Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n");

  return `${replaceClassNames(GLASS_BASE_CSS, className)}\n\n.${className} {\n${varLines}\n}${generateContentCss(settings, className)}`;
}

export function generateHtmlSnippet(
  settings: GlassSettings,
  className = "glass",
  label = "Glass",
): string {
  const icon = settings.showIcon
    ? `\n    <svg class="${className}__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
      <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
      <circle cx="12" cy="14" r="2.5"/>
    </svg>`
    : "";

  return `<button type="button" class="${className}" aria-label="${label}">
  <span class="${className}__content">${icon}${icon ? "\n    " : ""}<span class="${className}__label">${label}</span>
  </span>
</button>`;
}

export function generateCombinedSnippet(
  settings: GlassSettings,
  className = "glass",
): string {
  return `<!-- Glass UI — place over a visible background (image/gradient) -->
<style>
${generateCssBlock(settings, className)}
</style>

${generateHtmlSnippet(settings, className)}
`;
}
