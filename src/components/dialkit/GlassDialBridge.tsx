import { useEffect } from "react";
import { DialRoot, useDialKit } from "dialkit";
import { glassDialConfig } from "../../dialkit/glass-dial-config";
import { useGlassStore } from "../../store/glass-store";
import type { BackgroundImageId } from "../../constants/background-images";
import type {
  GlassShape,
  GlassSettings,
  ProgressiveBlurMode,
  SpecularType,
} from "../../types/glass";

function mapDialToSettings(
  v: ReturnType<typeof useDialKit<typeof glassDialConfig>>,
): Partial<GlassSettings> {
  return {
    shape: v.shape as GlassShape,
    width: v.size.width,
    height: v.size.height,
    borderRadius: v.size.borderRadius,
    circleSize: v.size.circleSize,
    backgroundImage: v.background.image as BackgroundImageId,
    backgroundBrightness: v.background.brightness,
    blur: v.optics.blur,
    blurOpacity: v.optics.blurOpacity,
    progressiveBlur: v.optics.progressiveBlur,
    progressiveBlurMode: v.optics.progressiveBlurMode as ProgressiveBlurMode,
    chromaticAberration: v.optics.chromaticAberration,
    chromaticStrength: v.optics.chromaticStrength,
    chromaticBase: v.optics.chromaticBase,
    bezelWidth: v.geometry.bezelWidth,
    glassThickness: v.geometry.glassThickness,
    refractiveIndex: v.geometry.refractiveIndex,
    refractionLevel: v.geometry.refractionLevel,
    magnifyingScale: v.geometry.magnifyingScale,
    theme: "custom",
    glassColor: v.theme.glassColor,
    glassBackgroundOpacity: v.theme.glassBackgroundOpacity,
    pressedGlassOpacity: v.theme.pressedGlassOpacity,
    specularType: v.specular.specularType as SpecularType,
    specularOpacity: v.specular.specularOpacity,
    specularThickness: v.specular.specularThickness,
    specularBlur: v.specular.specularBlur,
    specularAngle: v.specular.specularAngle,
    specularSaturation: v.specular.specularSaturation,
    shadowOpacity: v.shadow.shadowOpacity,
    shadowBlur: v.shadow.shadowBlur,
    shadowOffsetX: v.shadow.shadowOffsetX,
    shadowOffsetY: v.shadow.shadowOffsetY,
    liquidEnabled: v.interaction.liquidEnabled,
    pressScale: v.interaction.pressScale,
    pressRefraction: v.interaction.pressRefraction,
    interactionSpeed: v.interaction.interactionSpeed,
    showIcon: v.icon.showIcon,
    iconOpacity: v.icon.iconOpacity,
    iconScale: v.icon.iconScale,
    iconColor: v.icon.iconColor,
  };
}

function GlassDialSync() {
  const values = useDialKit("Liquid Glass", glassDialConfig, {
    id: "glass-effect-playground",
    persist: true,
  });

  const updateSettings = useGlassStore((s) => s.updateSettings);
  const setPreviewCount = useGlassStore((s) => s.setPreviewCount);
  const setCustomClassName = useGlassStore((s) => s.setCustomClassName);

  useEffect(() => {
    updateSettings(mapDialToSettings(values));
    setPreviewCount(values.previewCount);
    setCustomClassName(values.export.cssClass);
  }, [values, updateSettings, setPreviewCount, setCustomClassName]);

  return null;
}

export function GlassDialKit() {
  return (
    <>
      <GlassDialSync />
      <DialRoot position="top-left" theme="dark" productionEnabled />
    </>
  );
}
