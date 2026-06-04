import { create } from "zustand";
import {
  defaultGlassSettings,
  type CodeFormat,
  type GlassSettings,
} from "../types/glass";

interface GlassStore {
  settings: GlassSettings;
  previewCount: number;
  codeFormat: CodeFormat;
  customClassName: string;
  isPressed: boolean;
  updateSettings: (partial: Partial<GlassSettings>) => void;
  resetSettings: () => void;
  setPreviewCount: (count: number) => void;
  setCodeFormat: (format: CodeFormat) => void;
  setCustomClassName: (name: string) => void;
  setIsPressed: (pressed: boolean) => void;
}

export const useGlassStore = create<GlassStore>((set) => ({
  settings: { ...defaultGlassSettings },
  previewCount: 1,
  codeFormat: "combined",
  customClassName: "glass",
  isPressed: false,

  updateSettings: (partial) =>
    set((state) => ({
      settings: { ...state.settings, ...partial },
    })),

  resetSettings: () => set({ settings: { ...defaultGlassSettings } }),

  setPreviewCount: (count) =>
    set({ previewCount: Math.min(4, Math.max(1, count)) }),

  setCodeFormat: (format) => set({ codeFormat: format }),

  setCustomClassName: (name) =>
    set({ customClassName: name.replace(/[^a-zA-Z0-9_-]/g, "") || "glass" }),

  setIsPressed: (pressed) => set({ isPressed: pressed }),
}));
