import { useState, type ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Section({ title, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border-b border-white/[0.04] last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-2.5 text-left text-xs font-medium text-white/50 transition-colors hover:text-white/75"
      >
        {title}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className={`text-white/30 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </button>
      {open && (
        <div className="flex flex-col gap-3.5 px-5 pb-4">{children}</div>
      )}
    </section>
  );
}
