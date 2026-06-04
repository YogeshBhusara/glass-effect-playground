import {
  BACKGROUND_IMAGES,
  type BackgroundImageId,
} from "../../constants/background-images";
import { useGlassStore } from "../../store/glass-store";

export function BackgroundPicker() {
  const selected = useGlassStore((s) => s.settings.backgroundImage);
  const update = useGlassStore((s) => s.updateSettings);

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-[11px] text-white/50 sm:inline">Background</span>
      <div className="flex gap-1.5 rounded-xl bg-black/35 p-1 backdrop-blur-md">
        {BACKGROUND_IMAGES.map((img) => {
          const active = selected === img.id;
          return (
            <button
              key={img.id}
              type="button"
              title={img.description}
              onClick={() =>
                update({ backgroundImage: img.id as BackgroundImageId })
              }
              className={`group relative overflow-hidden rounded-lg transition-all ${
                active
                  ? "ring-2 ring-white/90 ring-offset-1 ring-offset-black/40"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img.thumb}
                alt={img.label}
                width={56}
                height={38}
                className="block h-[38px] w-[56px] object-cover"
              />
              <span
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-1 py-0.5 text-[9px] font-medium ${
                  active ? "text-white" : "text-white/80"
                }`}
              >
                {img.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
