import { BADGES } from "../data/badges";
import { useGame } from "../state/GameContext";

interface BadgeProps {
  icon: string;
  title: string;
  earned: boolean;
  compact?: boolean;
}

export function Badge({ icon, title, earned, compact }: BadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 rounded-2xl px-2 py-1 ${
        earned ? "bg-purple/40 text-white" : "bg-white/5 text-slate"
      }`}
      aria-label={`${title}${earned ? " earned" : " not yet earned"}`}
    >
      <span className={`text-[20px] ${earned ? "scale-100" : "grayscale opacity-50"}`}>{icon}</span>
      {!compact ? <span className="text-[14px] font-semibold">{title}</span> : null}
    </div>
  );
}

export function BadgeCollection({ compact = false }: { compact?: boolean }) {
  const { state } = useGame();

  return (
    <ul className="flex flex-wrap items-center gap-1" aria-label="Badge collection">
      {BADGES.map((badge) => (
        <li key={badge.id}>
          <Badge
            icon={badge.icon}
            title={badge.title}
            earned={state.badges.includes(badge.id)}
            compact={compact}
          />
        </li>
      ))}
    </ul>
  );
}
