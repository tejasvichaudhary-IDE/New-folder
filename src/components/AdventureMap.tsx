import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MISSIONS, MISSION_ORDER } from "../data/missions";
import { useGame, missionStatus } from "../state/GameContext";
import { Avatar } from "./Avatar";
import { GameButton } from "./GameButton";
import type { MissionId } from "../types/game";

const POINTS: Record<MissionId, { x: number; y: number }> = {
  "AS-01": { x: 12, y: 18 },
  "AS-02": { x: 38, y: 38 },
  "AS-03": { x: 62, y: 22 },
  "AS-04": { x: 78, y: 58 },
  "AS-05": { x: 88, y: 18 },
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function AdventureMap() {
  const navigate = useNavigate();
  const { state, visitMission, finishTravel, clearUnlock } = useGame();
  const [travelT, setTravelT] = useState(1);

  const finishRef = useRef(finishTravel);
  finishRef.current = finishTravel;

  useEffect(() => {
    if (!state.traveling) {
      setTravelT(1);
      return;
    }
    setTravelT(0);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 1600);
      setTravelT(next);
      if (next < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        finishRef.current();
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state.traveling]);

  const avatarPos = useMemo(() => {
    if (state.traveling) {
      const from = POINTS[state.traveling.from];
      const to = POINTS[state.traveling.to];
      return { x: lerp(from.x, to.x, travelT), y: lerp(from.y, to.y, travelT) };
    }
    const here = POINTS[state.currentMission];
    return here;
  }, [state.traveling, state.currentMission, travelT]);

  const path = MISSION_ORDER.map((id) => `${POINTS[id].x},${POINTS[id].y}`).join(" ");

  function openMission(id: MissionId) {
    if (!visitMission(id)) {
      return;
    }
    navigate(`/mission/${id}`);
  }

  return (
    <section className="relative overflow-hidden rounded-[28px] bg-ink card-glow">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,123,187,0.28),transparent_36%),radial-gradient(circle_at_80%_70%,rgba(87,240,238,0.12),transparent_30%)]" />
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/10]">
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" aria-hidden>
          <polyline
            points={path}
            fill="none"
            stroke="#8A7BBB"
            strokeWidth="1.4"
            strokeDasharray="2 1.4"
            strokeLinecap="round"
            className={state.traveling ? "animate-[path-glow_1s_ease-in-out_infinite]" : ""}
          />
        </svg>

        {MISSIONS.map((mission) => {
          const point = POINTS[mission.id];
          const status = missionStatus(
            mission.id,
            state.unlockedMissions,
            state.completedMissions,
            state.currentMission,
          );
          const unlocking = state.justUnlocked === mission.id;
          return (
            <button
              key={mission.id}
              type="button"
              disabled={status === "locked" || Boolean(state.traveling)}
              onClick={() => openMission(mission.id)}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
              className={`absolute z-10 flex w-[7.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-3xl px-2 py-2 sm:w-36 ${
                status === "locked" ? "opacity-55" : "pressable"
              } ${unlocking ? "animate-[unlock-pulse_1.4s_ease-out_2]" : ""}`}
              aria-label={`${mission.id} ${mission.mapLabel}, ${status}`}
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full text-[26px] ${
                  status === "completed"
                    ? "bg-success/20 ring-2 ring-success"
                    : status === "locked"
                      ? "bg-locked"
                      : "bg-purple ring-2 ring-cyan"
                }`}
              >
                {status === "locked" ? "🔒" : mission.icon}
              </span>
              <span className="mt-1 font-display text-[16px] font-bold text-white">{mission.id}</span>
              <span className="text-[14px] text-lilac">{mission.mapLabel}</span>
              {status === "completed" ? (
                <span className="text-[14px] text-success">✓</span>
              ) : status === "current" ? (
                <span className="text-[14px] text-cyan">●</span>
              ) : (
                <span className="text-[14px] text-slate">🔒</span>
              )}
            </button>
          );
        })}

        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[115%]"
          style={{ left: `${avatarPos.x}%`, top: `${avatarPos.y}%` }}
        >
          <Avatar state={state.traveling ? "travelling" : "idle"} size="sm" />
        </div>
      </div>

      {state.justUnlocked ? (
        <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-3xl bg-deep/95 px-4 py-3 card-glow">
            <p className="font-display text-[18px] font-bold text-white">NEW MISSION UNLOCKED!</p>
            <GameButton
              variant="cyan"
              onClick={() => {
                const id = state.justUnlocked;
                clearUnlock();
                if (id) {
                  openMission(id);
                }
              }}
            >
              GO →
            </GameButton>
          </div>
        </div>
      ) : null}
    </section>
  );
}
