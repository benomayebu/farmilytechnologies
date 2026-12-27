import { simulated } from "@/lib/content/story";

/** Two or three choices, one pressed. Hidden without JavaScript, where every
 *  version is shown instead (see layout.tsx). */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="needs-js inline-flex max-w-full rounded-xl bg-ink/[0.08] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`min-h-11 rounded-lg px-2.5 py-2 text-[0.9375rem] font-semibold transition-[background-color,box-shadow] duration-150 sm:px-5 sm:text-body ${
            o.value === value ? "bg-white text-ink shadow-sm ring-1 ring-ink/15" : "text-ink/80 hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Simulated({ className = "" }: { className?: string }) {
  return <p className={`text-small text-ink/75 ${className}`}>{simulated}</p>;
}

export const panel = "rounded-2xl bg-white ring-1 ring-line";
export const textLink =
  "inline-flex min-h-11 items-center text-body font-semibold text-teal-deep underline decoration-teal-deep/40 underline-offset-4 transition-colors duration-150 hover:decoration-teal-deep";
