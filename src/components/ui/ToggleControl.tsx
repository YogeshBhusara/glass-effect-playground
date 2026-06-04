interface ToggleControlProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleControl({ label, checked, onChange }: ToggleControlProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-[11px] text-white/45">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-[22px] w-10 shrink-0 rounded-full transition-colors ${
          checked ? "bg-white/90" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-[3px] h-4 w-4 rounded-full shadow transition-transform ${
            checked
              ? "translate-x-[22px] bg-zinc-900"
              : "translate-x-[3px] bg-white"
          }`}
        />
      </button>
    </label>
  );
}
