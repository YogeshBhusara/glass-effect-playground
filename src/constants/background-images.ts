export type BackgroundImageId = "city" | "nature" | "workspace";

export interface BackgroundImageOption {
  id: BackgroundImageId;
  label: string;
  description: string;
  url: string;
  thumb: string;
}

export const BACKGROUND_IMAGES: BackgroundImageOption[] = [
  {
    id: "city",
    label: "City",
    description: "Urban skyline",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=120&h=80&q=70",
  },
  {
    id: "nature",
    label: "Nature",
    description: "Mountain landscape",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=120&h=80&q=70",
  },
  {
    id: "workspace",
    label: "Workspace",
    description: "Desk & objects",
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=85",
    thumb:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=120&h=80&q=70",
  },
];

export function getBackgroundById(id: BackgroundImageId): BackgroundImageOption {
  return (
    BACKGROUND_IMAGES.find((img) => img.id === id) ?? BACKGROUND_IMAGES[0]
  );
}
