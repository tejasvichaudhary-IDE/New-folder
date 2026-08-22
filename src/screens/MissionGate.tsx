import { Navigate, useParams } from "react-router-dom";
import { useGame } from "../state/GameContext";
import { AS01 } from "./AS01";
import { AS02 } from "./AS02";
import { AS03 } from "./AS03";
import { AS04 } from "./AS04";
import { AS05 } from "./AS05";
import type { MissionId } from "../types/game";

const SCREENS = {
  "AS-01": AS01,
  "AS-02": AS02,
  "AS-03": AS03,
  "AS-04": AS04,
  "AS-05": AS05,
} as const;

export function MissionGate() {
  const { id } = useParams();
  const { isUnlocked } = useGame();
  const missionId = id as MissionId;
  const Screen = SCREENS[missionId];

  if (!Screen || !isUnlocked(missionId)) {
    return <Navigate to="/map" replace />;
  }

  return <Screen />;
}
