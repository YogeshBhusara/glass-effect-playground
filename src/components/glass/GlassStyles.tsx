import { GLASS_BASE_CSS, generateContentCss } from "../../lib/glass-css";
import { useGlassStore } from "../../store/glass-store";

export function GlassStyles() {
  const className = useGlassStore((s) => s.customClassName);
  const settings = useGlassStore((s) => s.settings);

  const base = GLASS_BASE_CSS.replace(/\.glass\b/g, `.${className}`).replace(
    /\.glass__/g,
    `.${className}__`,
  );

  return <style>{`${base}${generateContentCss(settings, className)}`}</style>;
}
