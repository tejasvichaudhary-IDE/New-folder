import type { Superpower } from "../types/game";

interface SuperpowerCardProps {
  icon: string;
  label: string;
  selected?: boolean;
  result?: "correct" | "incorrect" | null;
  onSelect: () => void;
  disabled?: boolean;
}

export function SuperpowerCard({
  icon,
  label,
  selected,
  result,
  onSelect,
  disabled,
}: SuperpowerCardProps) {
  const ring =
    result === "correct"
      ? "ring-2 ring-success bg-success/15"
      : result === "incorrect"
        ? "ring-2 ring-lilac bg-white/5"
        : selected
          ? "ring-2 ring-cyan bg-purple/40"
          : "bg-ink";

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={`pressable flex min-h-20 flex-1 flex-col items-center justify-center rounded-3xl px-3 py-3 card-glow ${ring}`}
    >
      <span className="text-[24px]" aria-hidden>
        {icon}
      </span>
      <span className="mt-1 text-[16px] font-bold tracking-wide text-white">{label}</span>
      {result === "correct" ? <span className="text-[14px] text-success">✓ Yes!</span> : null}
      {result === "incorrect" ? <span className="text-[14px] text-lilac">Try again</span> : null}
    </button>
  );
}

export type SuperpowerChoice = Superpower;
