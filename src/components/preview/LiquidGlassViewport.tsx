import { useEffect, useRef, useState, useCallback } from "react";
import { getBackgroundById } from "../../constants/background-images";
import { computeGlassLayouts, hitTestGlass } from "../../lib/liquid-glass/layout";
import { LiquidGlassRenderer } from "../../lib/liquid-glass/renderer";
import { mapSettingsToUniforms } from "../../lib/liquid-glass/settings-map";
import { GlassElement } from "../glass/GlassElement";
import { GlassStyles } from "../glass/GlassStyles";
import { useGlassStore } from "../../store/glass-store";

interface LiquidGlassViewportProps {
  brightness: number;
}

export function LiquidGlassViewport({ brightness }: LiquidGlassViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<LiquidGlassRenderer | null>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.45 });
  const pressedIndexRef = useRef(-1);
  const sizeRef = useRef({ w: 800, h: 500 });
  const [useCssFallback, setUseCssFallback] = useState(false);
  const [size, setSize] = useState({ w: 800, h: 500 });

  const settings = useGlassStore((s) => s.settings);
  const previewCount = useGlassStore((s) => s.previewCount);
  const backgroundImage = useGlassStore((s) => s.settings.backgroundImage);
  const isPressed = useGlassStore((s) => s.isPressed);
  const setIsPressed = useGlassStore((s) => s.setIsPressed);
  const customClassName = useGlassStore((s) => s.customClassName);

  const bg = getBackgroundById(backgroundImage);

  const drawFrame = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer || useCssFallback) return;

    const { w, h } = sizeRef.current;
    if (w < 2 || h < 2) return;

    const layouts = computeGlassLayouts(previewCount, settings, w, h);
    const uniforms = mapSettingsToUniforms(settings);

    renderer.render(
      brightness,
      mouseRef.current,
      layouts.map((layout, i) => ({
        centerX: layout.centerX,
        centerY: layout.centerY,
        uniforms,
        pressed:
          settings.liquidEnabled && isPressed && pressedIndexRef.current === i
            ? 1
            : 0,
      })),
    );
  }, [brightness, previewCount, settings, isPressed, useCssFallback]);

  const scheduleDraw = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(drawFrame);
  }, [drawFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: LiquidGlassRenderer | null = null;
    try {
      renderer = new LiquidGlassRenderer(canvas);
      rendererRef.current = renderer;
    } catch {
      setUseCssFallback(true);
      return;
    }

    const syncSize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (width < 2 || height < 2) return;
      sizeRef.current = { w: width, h: height };
      setSize({ w: width, h: height });
      renderer!.resize(width, height);
      scheduleDraw();
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    syncSize();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
      renderer?.dispose();
      rendererRef.current = null;
    };
  }, [scheduleDraw]);

  useEffect(() => {
    if (useCssFallback) return;
    const renderer = rendererRef.current;
    if (!renderer) return;
    renderer.loadImage(bg.url).then(scheduleDraw).catch(() => scheduleDraw());
  }, [bg.url, scheduleDraw, useCssFallback]);

  useEffect(() => {
    scheduleDraw();
  }, [scheduleDraw]);

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
    scheduleDraw();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!settings.liquidEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const { w, h } = sizeRef.current;
    const layouts = computeGlassLayouts(previewCount, settings, w, h);
    const hit = hitTestGlass(layouts, settings, nx, ny, w, h);
    if (hit >= 0) {
      pressedIndexRef.current = hit;
      setIsPressed(true);
      e.currentTarget.setPointerCapture(e.pointerId);
      scheduleDraw();
    }
  };

  const onPointerUp = () => {
    pressedIndexRef.current = -1;
    setIsPressed(false);
    scheduleDraw();
  };

  if (useCssFallback) {
    return (
      <div className="relative min-h-0 flex-1">
        <GlassStyles />
        <div className="flex h-full flex-wrap items-center justify-center gap-8 p-8">
          {Array.from({ length: previewCount }).map((_, i) => (
            <GlassElement key={i} index={i} />
          ))}
        </div>
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-amber-200/70">
          WebGL unavailable — showing CSS glass fallback
        </p>
      </div>
    );
  }

  const layouts = computeGlassLayouts(previewCount, settings, size.w, size.h);

  return (
    <div ref={containerRef} className="relative min-h-0 flex-1">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        aria-label="Liquid glass preview"
      />

      {layouts.map((layout, i) => (
        <div
          key={i}
          className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 text-center"
          style={{
            left: `${layout.centerX * 100}%`,
            top: `${layout.centerY * 100}%`,
            width: layout.width,
            height: layout.height,
            color: settings.iconColor,
            textShadow: "0 1px 4px rgba(0,0,0,0.55)",
          }}
        >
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
              style={{
                opacity: settings.iconOpacity,
                filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.45))",
              }}
            >
              <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z" />
              <circle cx="12" cy="14" r="2.5" />
            </svg>
          )}
          <span className="text-sm font-medium" style={{ opacity: 0.95 }}>
            Glass
          </span>
        </div>
      ))}

      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3 py-1 text-[10px] text-white/60 backdrop-blur-sm">
        Move cursor along the edge · tap glass to press
      </p>
    </div>
  );
}
