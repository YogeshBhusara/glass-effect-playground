import { useEffect } from "react";
import { ControlsPanel } from "./components/controls/ControlsPanel";
import { CodePanel } from "./components/code/CodePanel";
import { GlassStyles } from "./components/glass/GlassStyles";
import { PreviewCanvas } from "./components/preview/PreviewCanvas";
import { BACKGROUND_IMAGES } from "./constants/background-images";

export default function App() {
  useEffect(() => {
    BACKGROUND_IMAGES.forEach((img) => {
      const el = new Image();
      el.src = img.url;
    });
  }, []);
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#09090b] text-white">
      <GlassStyles />
      <ControlsPanel />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 items-center justify-between px-6 py-4">
          <h1 className="text-[15px] font-medium tracking-tight text-white/90">
            Glass Playground
          </h1>
          <span className="text-[11px] text-white/35">
            Preview · tune · copy code
          </span>
        </header>

        <main className="flex min-h-0 flex-1 flex-col gap-3 px-4 pb-4">
          <PreviewCanvas />
          <CodePanel />
        </main>
      </div>
    </div>
  );
}
