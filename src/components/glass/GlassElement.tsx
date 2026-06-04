import { buildGlassCssVariables } from "../../lib/glass-css";
import { useGlassStore } from "../../store/glass-store";
import type { CSSProperties } from "react";

interface GlassElementProps {
  index?: number;
  interactive?: boolean;
}

export function GlassElement({ index = 0, interactive = true }: GlassElementProps) {
  const settings = useGlassStore((s) => s.settings);
  const isPressed = useGlassStore((s) => s.isPressed);
  const setIsPressed = useGlassStore((s) => s.setIsPressed);
  const customClassName = useGlassStore((s) => s.customClassName);

  const style = buildGlassCssVariables(settings) as CSSProperties;

  const Tag = interactive && settings.liquidEnabled ? "button" : "div";

  return (
    <Tag
      type={Tag === "button" ? "button" : undefined}
      className={`${customClassName} ${isPressed && interactive ? "is-pressed" : ""}`}
      style={{
        ...style,
        cursor: interactive && settings.liquidEnabled ? "pointer" : undefined,
      }}
      onPointerDown={
        interactive && settings.liquidEnabled
          ? () => setIsPressed(true)
          : undefined
      }
      onPointerUp={
        interactive && settings.liquidEnabled
          ? () => setIsPressed(false)
          : undefined
      }
      onPointerLeave={
        interactive && settings.liquidEnabled
          ? () => setIsPressed(false)
          : undefined
      }
      onPointerCancel={
        interactive && settings.liquidEnabled
          ? () => setIsPressed(false)
          : undefined
      }
      aria-label={`Glass element ${index + 1}`}
    >
      <span className={`${customClassName}__content`}>
        {settings.showIcon && (
          <svg
            className={`${customClassName}__icon`}
            width={28 * settings.iconScale}
            height={28 * settings.iconScale}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z" />
            <circle cx="12" cy="14" r="2.5" />
          </svg>
        )}
        <span className={`${customClassName}__label`}>Glass</span>
      </span>
    </Tag>
  );
}
