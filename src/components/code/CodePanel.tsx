import { useMemo, useState } from "react";
import {
  generateCombinedSnippet,
  generateCssBlock,
  generateHtmlSnippet,
} from "../../lib/glass-css";
import { useGlassStore } from "../../store/glass-store";
import type { CodeFormat } from "../../types/glass";

const FORMATS: { id: CodeFormat; label: string }[] = [
  { id: "combined", label: "All" },
  { id: "css", label: "CSS" },
  { id: "html", label: "HTML" },
];

export function CodePanel() {
  const settings = useGlassStore((s) => s.settings);
  const codeFormat = useGlassStore((s) => s.codeFormat);
  const setCodeFormat = useGlassStore((s) => s.setCodeFormat);
  const customClassName = useGlassStore((s) => s.customClassName);
  const setCustomClassName = useGlassStore((s) => s.setCustomClassName);

  const [copied, setCopied] = useState(false);

  const code = useMemo(() => {
    switch (codeFormat) {
      case "css":
        return generateCssBlock(settings, customClassName);
      case "html":
        return generateHtmlSnippet(settings, customClassName);
      case "combined":
      default:
        return generateCombinedSnippet(settings, customClassName);
    }
  }, [settings, codeFormat, customClassName]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="flex h-[240px] shrink-0 flex-col overflow-hidden rounded-2xl bg-zinc-900/80 ring-1 ring-white/[0.06]">
      <header className="flex items-center gap-3 border-b border-white/[0.04] px-4 py-2.5">
        <span className="text-xs text-white/50">Export</span>

        <div className="flex rounded-lg bg-white/[0.04] p-0.5">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setCodeFormat(f.id)}
              className={`rounded-md px-3 py-1 text-[11px] transition-colors ${
                codeFormat === f.id
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/65"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        <input
          type="text"
          value={customClassName}
          onChange={(e) => setCustomClassName(e.target.value)}
          aria-label="CSS class name"
          className="w-20 rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/80 outline-none ring-1 ring-transparent focus:ring-white/20"
        />

        <button
          type="button"
          onClick={handleCopy}
          className="rounded-lg bg-white px-3.5 py-1.5 text-[11px] font-medium text-zinc-900 transition-opacity hover:opacity-90"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </header>

      <pre className="flex-1 overflow-auto p-4 font-mono text-[11px] leading-[1.6] text-emerald-300/75">
        <code>{code}</code>
      </pre>

      <p className="border-t border-white/[0.04] px-4 py-2 text-[10px] text-white/35">
        Preview uses WebGL edge refraction (like{" "}
        <a
          href="https://experiments.thisiswhitespace.com/liquid-glass-recorder"
          target="_blank"
          rel="noreferrer"
          className="text-white/50 underline-offset-2 hover:text-white/70 hover:underline"
        >
          Liquid Glass Recorder
        </a>
        ). Export is CSS <code className="text-white/45">backdrop-filter</code>{" "}
        for production sites.
      </p>
    </section>
  );
}
