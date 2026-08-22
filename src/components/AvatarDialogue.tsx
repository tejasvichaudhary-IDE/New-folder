import type { ReactNode } from "react";
import { Avatar } from "./Avatar";
import type { AvatarState } from "../types/game";

interface AvatarDialogueProps {
  line: string;
  state?: AvatarState;
  size?: "sm" | "md" | "lg";
  children?: ReactNode;
}

export function AvatarDialogue({
  line,
  state = "idle",
  size = "md",
  children,
}: AvatarDialogueProps) {
  return (
    <div className="flex items-end gap-3 sm:gap-4">
      <Avatar state={state} size={size} />
      <div className="mb-4 max-w-xl">
        <p className="sr-only">Illy says:</p>
        <div
          className="relative rounded-3xl rounded-bl-md bg-ink px-4 py-3 text-[18px] text-white card-glow"
          role="status"
        >
          {line}
          <span className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 bg-ink" aria-hidden />
        </div>
        {children}
      </div>
    </div>
  );
}
