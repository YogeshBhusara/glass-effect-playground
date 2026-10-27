import { useEffect } from "react";
import { CodePanel } from "./components/code/CodePanel";
import { GlassDialKit } from "./components/dialkit/GlassDialBridge";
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
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#09090b] text-white">
      <GlassDialKit />

      <header className="flex shrink-0 items-center justify-between px-6 py-4">
        <h1 className="text-[15px] font-medium tracking-tight text-white/90">
          Glass Playground
        </h1>
        <span className="text-[11px] text-white/35">
          Tune with DialKit · copy code below
        </span>
      </header>

      <main className="flex min-h-0 flex-1 flex-col gap-3 px-4 pb-4">
        <PreviewCanvas />
        <CodePanel />
      </main>
    </div>
  );
}
