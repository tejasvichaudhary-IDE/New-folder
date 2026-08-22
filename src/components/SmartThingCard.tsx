interface SmartThingCardProps {
  name: string;
  icon: string;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export function SmartThingCard({ name, icon, selected, disabled, onSelect }: SmartThingCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled && !selected}
      aria-pressed={selected}
      className={`pressable flex min-h-24 flex-col items-center justify-center rounded-3xl p-3 text-center card-glow ${
        selected ? "bg-purple ring-2 ring-cyan" : "bg-ink"
      }`}
    >
      <span className="text-[28px]" aria-hidden>
        {icon}
      </span>
      <span className="mt-1 text-[16px] font-semibold text-white">{name}</span>
      {selected ? (
        <span className="mt-1 text-[14px] font-semibold text-success">✓ On the board</span>
      ) : null}
    </button>
  );
}
