interface ProgressIndicatorProps {
  label: string;
  value: number;
  total: number;
}

export function ProgressIndicator({ label, value, total }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink/80 px-4 py-3 card-glow">
      <p className="text-[14px] font-semibold uppercase tracking-wide text-lilac">{label}</p>
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5" aria-hidden>
          {Array.from({ length: total }).map((_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full ${
                index < value ? "bg-success" : "bg-locked"
              }`}
            />
          ))}
        </div>
        <p className="text-[18px] font-display font-bold text-white" aria-live="polite">
          {value} / {total}
        </p>
      </div>
    </div>
  );
}
