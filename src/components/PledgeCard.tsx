import { GameButton } from "./GameButton";
import type { Pledge } from "../types/game";

interface PledgeCardProps {
  pledge: Pledge;
  done: boolean;
  open: boolean;
  onOpen: () => void;
  onGotIt: () => void;
}

export function PledgeCard({ pledge, done, open, onOpen, onGotIt }: PledgeCardProps) {
  return (
    <article
      className={`rounded-3xl bg-ink p-4 text-left card-glow ${done ? "ring-2 ring-success" : ""}`}
    >
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full items-start gap-3"
        aria-expanded={open}
      >
        <span className="text-[28px]" aria-hidden>
          {pledge.icon}
        </span>
        <span className="flex-1">
          <span className="block font-display text-[20px] font-bold text-white">{pledge.title}</span>
          <span className="mt-1 block text-[16px] text-lilac">{pledge.text}</span>
        </span>
        {done ? (
          <span className="text-[18px] text-success" aria-label="completed">
            ✓
          </span>
        ) : null}
      </button>
      {open && !done ? (
        <div className="mt-3 rounded-2xl bg-deep/80 p-3">
          <p className="text-[16px] text-pale">{pledge.example}</p>
          {pledge.id === "private" ? (
            <ul className="mt-2 text-[16px] text-lilac">
              <li>• Password</li>
              <li>• Address</li>
              <li>• Personal information</li>
            </ul>
          ) : null}
          <GameButton className="mt-3 w-full" onClick={onGotIt}>
            GOT IT
          </GameButton>
        </div>
      ) : null}
    </article>
  );
}
