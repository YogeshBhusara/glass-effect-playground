import { useGlassStore } from "../../store/glass-store";
import { LiquidGlassViewport } from "./LiquidGlassViewport";

export function PreviewCanvas() {
  const brightness = useGlassStore((s) => s.settings.backgroundBrightness);

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-zinc-950 ring-1 ring-white/[0.06]">
      <header className="relative z-10 flex items-center justify-end gap-3 px-4 py-3">
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300/90">
          Liquid WebGL preview
        </span>
      </header>

      <LiquidGlassViewport brightness={brightness} />
    </section>
  );
}
