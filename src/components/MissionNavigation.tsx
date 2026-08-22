import { Link } from "react-router-dom";
import { useGame, missionStatus } from "../state/GameContext";
import { MISSIONS } from "../data/missions";
import type { MissionId } from "../types/game";

export function MissionNavigation() {
  const { state } = useGame();

  return (
    <nav aria-label="Mission journey" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-1 text-[14px] sm:text-[15px]">
        {MISSIONS.map((mission, index) => {
          const status = missionStatus(
            mission.id,
            state.unlockedMissions,
            state.completedMissions,
            state.currentMission,
          );
          const mark = status === "completed" ? "✓" : status === "locked" ? "🔒" : "●";
          const color =
            status === "completed"
              ? "text-success"
              : status === "locked"
                ? "text-slate"
                : "text-cyan";
          const current = status !== "locked" && mission.id === state.currentMission;

          return (
            <li key={mission.id} className="flex items-center gap-1">
              {index > 0 ? <span className="px-1 text-slate" aria-hidden>───</span> : null}
              {status === "locked" ? (
                <span className={`rounded-full px-2 py-1 ${color}`} aria-label={`${mission.id} locked`}>
                  {mission.id} {mark}
                </span>
              ) : (
                <Link
                  to={`/mission/${mission.id}`}
                  className={`rounded-full px-2 py-1 ${color} ${current ? "bg-white/10 ring-1 ring-cyan" : ""}`}
                  aria-current={current ? "page" : undefined}
                  aria-label={`${mission.id} ${status}`}
                >
                  {mission.id} {mark}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function canOpenMission(id: MissionId, unlocked: MissionId[]) {
  return unlocked.includes(id);
}
