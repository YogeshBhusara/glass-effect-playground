import { Section } from "../ui/Section";
import { SliderControl } from "../ui/SliderControl";
import { ToggleControl } from "../ui/ToggleControl";
import { SelectControl } from "../ui/SelectControl";
import {
  darkGlassPreset,
  lightGlassPreset,
} from "../../types/glass";
import { useGlassStore } from "../../store/glass-store";

export function ControlsPanel() {
  const settings = useGlassStore((s) => s.settings);
  const update = useGlassStore((s) => s.updateSettings);
  const previewCount = useGlassStore((s) => s.previewCount);
  const setPreviewCount = useGlassStore((s) => s.setPreviewCount);
  const resetSettings = useGlassStore((s) => s.resetSettings);

  return (
    <aside className="flex h-full w-[272px] shrink-0 flex-col border-r border-white/[0.04] bg-[#0c0c0e]">
      <header className="flex items-center justify-between px-5 py-4">
        <span className="text-xs font-medium text-white/50">Settings</span>
        <button
          type="button"
          onClick={resetSettings}
          className="text-[11px] text-white/35 transition-colors hover:text-white/70"
        >
          Reset
        </button>
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <Section title="Shape">
          <SelectControl
            label="Shape"
            value={settings.shape}
            options={[
              { value: "circle", label: "Circle" },
              { value: "rectangle", label: "Rectangle" },
            ]}
            onChange={(shape) => update({ shape })}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPreviewCount(previewCount + 1)}
              disabled={previewCount >= 4}
              className="flex-1 rounded-lg bg-white/[0.04] py-2 text-xs text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white/90 disabled:opacity-30"
            >
              Add item
            </button>
            <button
              type="button"
              onClick={() => setPreviewCount(previewCount - 1)}
              disabled={previewCount <= 1}
              className="flex-1 rounded-lg bg-white/[0.04] py-2 text-xs text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white/90 disabled:opacity-30"
            >
              Remove
            </button>
          </div>
          {settings.shape === "circle" ? (
            <SliderControl
              label="Circle size"
              value={settings.circleSize}
              min={80}
              max={320}
              unit="px"
              onChange={(circleSize) => update({ circleSize })}
            />
          ) : (
            <>
              <SliderControl
                label="Width"
                value={settings.width}
                min={120}
                max={480}
                unit="px"
                onChange={(width) => update({ width })}
              />
              <SliderControl
                label="Height"
                value={settings.height}
                min={80}
                max={360}
                unit="px"
                onChange={(height) => update({ height })}
              />
              <SliderControl
                label="Border radius"
                value={settings.borderRadius}
                min={0}
                max={80}
                unit="px"
                onChange={(borderRadius) => update({ borderRadius })}
              />
            </>
          )}
        </Section>

        <Section title="Icon">
          <ToggleControl
            label="Show icon"
            checked={settings.showIcon}
            onChange={(showIcon) => update({ showIcon })}
          />
          {settings.showIcon && (
            <>
              <SliderControl
                label="Icon opacity"
                value={settings.iconOpacity}
                min={0}
                max={1}
                step={0.05}
                onChange={(iconOpacity) => update({ iconOpacity })}
              />
              <SliderControl
                label="Icon scale"
                value={settings.iconScale}
                min={0.5}
                max={2}
                step={0.05}
                onChange={(iconScale) => update({ iconScale })}
              />
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] text-white/55">Icon color</span>
                <input
                  type="color"
                  value={settings.iconColor}
                  onChange={(e) => update({ iconColor: e.target.value })}
                  className="h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                />
              </label>
            </>
          )}
        </Section>

        <Section title="Geometry">
          <SliderControl
            label="Bezel width"
            value={settings.bezelWidth}
            min={0}
            max={4}
            step={0.5}
            unit="px"
            onChange={(bezelWidth) => update({ bezelWidth })}
          />
          <SliderControl
            label="Glass thickness"
            value={settings.glassThickness}
            min={0}
            max={32}
            onChange={(glassThickness) => update({ glassThickness })}
          />
          <SliderControl
            label="Refractive index"
            value={settings.refractiveIndex}
            min={1}
            max={2}
            step={0.05}
            onChange={(refractiveIndex) => update({ refractiveIndex })}
          />
          <SliderControl
            label="Refraction level"
            value={settings.refractionLevel}
            min={0}
            max={1}
            step={0.05}
            onChange={(refractionLevel) => update({ refractionLevel })}
          />
          <SliderControl
            label="Magnifying scale"
            value={settings.magnifyingScale}
            min={1}
            max={1.15}
            step={0.01}
            onChange={(magnifyingScale) => update({ magnifyingScale })}
          />
        </Section>

        <Section title="Optics">
          <SliderControl
            label="Blur"
            value={settings.blur}
            min={4}
            max={80}
            unit="px"
            onChange={(blur) => update({ blur })}
          />
          <SliderControl
            label="Blur opacity"
            value={settings.blurOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(blurOpacity) => update({ blurOpacity })}
          />
          <ToggleControl
            label="Progressive blur"
            checked={settings.progressiveBlur}
            onChange={(progressiveBlur) => update({ progressiveBlur })}
          />
          {settings.progressiveBlur && (
            <SelectControl
              label="Progressive blur mode"
              value={settings.progressiveBlurMode}
              options={[
                { value: "edge", label: "Edge falloff" },
                { value: "overlay", label: "Overlay" },
                { value: "bands", label: "Bands" },
              ]}
              onChange={(progressiveBlurMode) => update({ progressiveBlurMode })}
            />
          )}
          <ToggleControl
            label="Chromatic aberration"
            checked={settings.chromaticAberration}
            onChange={(chromaticAberration) => update({ chromaticAberration })}
          />
          {settings.chromaticAberration && (
            <>
              <SliderControl
                label="Chromatic strength"
                value={settings.chromaticStrength}
                min={0}
                max={2}
                step={0.05}
                onChange={(chromaticStrength) => update({ chromaticStrength })}
              />
              <SliderControl
                label="Chromatic base"
                value={settings.chromaticBase}
                min={0}
                max={1}
                step={0.05}
                onChange={(chromaticBase) => update({ chromaticBase })}
              />
            </>
          )}
        </Section>

        <Section title="Glass theme">
          <SelectControl
            label="Theme preset"
            value={settings.theme}
            options={[
              { value: "system", label: "System" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "custom", label: "Custom" },
            ]}
            onChange={(theme) => {
              if (theme === "light") {
                update({ ...lightGlassPreset, theme: "light" });
              } else if (theme === "dark") {
                update({ ...darkGlassPreset, theme: "dark" });
              } else {
                update({ theme });
              }
            }}
          />
          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] text-white/55">Glass color</span>
            <input
              type="color"
              value={settings.glassColor}
              onChange={(e) =>
                update({ glassColor: e.target.value, theme: "custom" })
              }
              className="h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
            />
          </label>
          <SliderControl
            label="Glass background opacity"
            value={settings.glassBackgroundOpacity}
            min={0}
            max={0.75}
            step={0.01}
            onChange={(glassBackgroundOpacity) =>
              update({ glassBackgroundOpacity, theme: "custom" })
            }
          />
          <SliderControl
            label="Pressed glass opacity"
            value={settings.pressedGlassOpacity}
            min={0}
            max={0.8}
            step={0.01}
            onChange={(pressedGlassOpacity) => update({ pressedGlassOpacity })}
          />
        </Section>

        <Section title="Liquid interaction">
          <ToggleControl
            label="Enabled"
            checked={settings.liquidEnabled}
            onChange={(liquidEnabled) => update({ liquidEnabled })}
          />
          <SliderControl
            label="Press scale"
            value={settings.pressScale}
            min={0.9}
            max={1}
            step={0.01}
            onChange={(pressScale) => update({ pressScale })}
          />
          <SliderControl
            label="Press refraction"
            value={settings.pressRefraction}
            min={1}
            max={2}
            step={0.05}
            onChange={(pressRefraction) => update({ pressRefraction })}
          />
          <SliderControl
            label="Speed"
            value={settings.interactionSpeed}
            min={0.05}
            max={0.6}
            step={0.05}
            unit="s"
            onChange={(interactionSpeed) => update({ interactionSpeed })}
          />
        </Section>

        <Section title="Specular highlight">
          <SelectControl
            label="Specular type"
            value={settings.specularType}
            options={[
              { value: "rim", label: "Rim lighting" },
              { value: "layered", label: "Layered specular" },
            ]}
            onChange={(specularType) => update({ specularType })}
          />
          <SliderControl
            label="Specular opacity"
            value={settings.specularOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(specularOpacity) => update({ specularOpacity })}
          />
          <SliderControl
            label="Specular thickness"
            value={settings.specularThickness}
            min={0}
            max={8}
            step={0.5}
            onChange={(specularThickness) => update({ specularThickness })}
          />
          <SliderControl
            label="Specular blur"
            value={settings.specularBlur}
            min={0}
            max={24}
            onChange={(specularBlur) => update({ specularBlur })}
          />
          <SliderControl
            label="Specular angle"
            value={settings.specularAngle}
            min={0}
            max={360}
            unit="°"
            onChange={(specularAngle) => update({ specularAngle })}
          />
        </Section>

        <Section title="Shadow">
          <SliderControl
            label="Shadow opacity"
            value={settings.shadowOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(shadowOpacity) => update({ shadowOpacity })}
          />
          <SliderControl
            label="Shadow blur"
            value={settings.shadowBlur}
            min={0}
            max={80}
            unit="px"
            onChange={(shadowBlur) => update({ shadowBlur })}
          />
          <SliderControl
            label="Shadow offset X"
            value={settings.shadowOffsetX}
            min={-40}
            max={40}
            unit="px"
            onChange={(shadowOffsetX) => update({ shadowOffsetX })}
          />
          <SliderControl
            label="Shadow offset Y"
            value={settings.shadowOffsetY}
            min={-40}
            max={40}
            unit="px"
            onChange={(shadowOffsetY) => update({ shadowOffsetY })}
          />
        </Section>
      </div>
    </aside>
  );
}
