import type { ReactNode } from "react";

interface MissionCardProps {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}

export function MissionCard({ eyebrow = "🔎 DETECTIVE MISSION", title, children }: MissionCardProps) {
  return (
    <article className="rounded-3xl bg-ink p-5 card-glow">
      <p className="text-[14px] font-semibold uppercase tracking-wide text-cyan">{eyebrow}</p>
      <h2 className="mt-2 font-display text-[24px] font-bold text-white">{title}</h2>
      {children ? <div className="mt-3 text-[18px] text-lilac">{children}</div> : null}
    </article>
  );
}
