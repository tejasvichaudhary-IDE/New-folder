import type { AvatarState } from "../types/game";

const STATE_SRC: Record<AvatarState, string> = {
  idle: "/illy.png",
  happy: "/illy-wave.png",
  pointing: "/illy.png",
  thinking: "/illy.png",
  encouraging: "/illy-wave.png",
  celebrating: "/illy-wave.png",
  travelling: "/illy.png",
};

const SIZE = {
  sm: "w-16 h-16",
  md: "w-28 h-28 sm:w-32 sm:h-32",
  lg: "w-40 h-40 sm:w-44 sm:h-44",
};

interface AvatarProps {
  state?: AvatarState;
  size?: keyof typeof SIZE;
  label?: string;
  className?: string;
}

export function Avatar({
  state = "idle",
  size = "md",
  label = "Illy, your detective guide",
  className = "",
}: AvatarProps) {
  return (
    <div className={`relative ${SIZE[size]} ${className}`} aria-hidden={false}>
      {(state === "celebrating" || state === "happy") && (
        <span className="pointer-events-none absolute -right-1 top-1 text-[18px] animate-[sparkle_1.2s_ease-in-out_infinite]">
          ✨
        </span>
      )}
      <img
        src={STATE_SRC[state]}
        alt={label}
        className={`illy-knockout h-full w-full object-contain object-bottom avatar-${state}`}
      />
    </div>
  );
}
