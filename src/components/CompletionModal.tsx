import type { ReactNode } from "react";
import { AvatarDialogue } from "./AvatarDialogue";
import { GameButton } from "./GameButton";
import { SparkleBurst } from "./TravelAnimation";

interface CompletionModalProps {
  title: string;
  message: string;
  badgeTitle?: string;
  badgeIcon?: string;
  summary?: string[];
  onContinue: () => void;
  extra?: ReactNode;
}

export function CompletionModal({
  title,
  message,
  badgeTitle,
  badgeIcon,
  summary,
  onContinue,
  extra,
}: CompletionModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-deep/70 p-4 sm:items-center">
      <SparkleBurst />
      <div
        role="dialog"
        aria-labelledby="complete-title"
        className="relative w-full max-w-lg rounded-3xl bg-ink p-5 card-glow"
      >
        <p className="text-[14px] font-semibold uppercase tracking-wide text-cyan">Mission complete!</p>
        <h2 id="complete-title" className="mt-1 font-display text-[26px] font-bold text-white">
          {title}
        </h2>
        {badgeTitle ? (
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-purple/30 px-4 py-3">
            <span className="text-[28px]" aria-hidden>
              {badgeIcon}
            </span>
            <div>
              <p className="text-[14px] text-lilac">New badge</p>
              <p className="text-[18px] font-semibold">{badgeTitle}</p>
            </div>
          </div>
        ) : null}
        {summary ? (
          <ul className="mt-4 space-y-1 text-[16px] text-lilac">
            {summary.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        ) : null}
        {extra}
        <div className="mt-4">
          <AvatarDialogue line={message} state="celebrating" size="sm" />
        </div>
        <GameButton className="mt-4 w-full" onClick={onContinue}>
          CONTINUE →
        </GameButton>
      </div>
    </div>
  );
}
