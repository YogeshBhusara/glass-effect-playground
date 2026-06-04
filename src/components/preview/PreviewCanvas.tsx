import { getBackgroundById } from "../../constants/background-images";
import { useGlassStore } from "../../store/glass-store";
import { BackgroundPicker } from "./BackgroundPicker";
import { GlassElement } from "../glass/GlassElement";
import { SliderControl } from "../ui/SliderControl";

export function PreviewCanvas() {
  const settings = useGlassStore((s) => s.settings);
  const previewCount = useGlassStore((s) => s.previewCount);
  const update = useGlassStore((s) => s.updateSettings);

  const bg = getBackgroundById(settings.backgroundImage);
  const brightness = settings.backgroundBrightness;

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-zinc-950 ring-1 ring-white/[0.06]">
      <img
        key={bg.id}
        src={bg.url}
        alt={bg.description}
        className="absolute inset-0 h-full w-full animate-fade-in object-cover"
        style={{ filter: `brightness(${brightness})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <BackgroundPicker />
        <div className="w-full max-w-[200px] sm:w-auto">
          <SliderControl
            label="Brightness"
            value={brightness}
            min={0.5}
            max={1.4}
            step={0.05}
            onChange={(backgroundBrightness) => update({ backgroundBrightness })}
          />
        </div>
      </header>

      <div className="relative z-10 flex flex-1 flex-wrap items-center justify-center gap-8 p-8">
        {Array.from({ length: previewCount }).map((_, i) => (
          <GlassElement key={i} index={i} />
        ))}
      </div>
    </section>
  );
}
