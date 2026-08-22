import { Link } from "react-router-dom";
import { MissionNavigation } from "./MissionNavigation";
import { BadgeCollection } from "./BadgeCollection";

interface GameHeaderProps {
  showBadges?: boolean;
}

export function GameHeader({ showBadges = true }: GameHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/8 bg-deep/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/map" className="flex items-center gap-2" aria-label="Adventure map">
          <img src="/logo.svg" alt="" className="h-8 w-8" />
          <span className="font-display text-[18px] font-bold text-white">Smart-Thing Detective</span>
        </Link>
        <MissionNavigation />
        {showBadges ? <BadgeCollection compact /> : <span className="hidden sm:block" />}
      </div>
    </header>
  );
}
