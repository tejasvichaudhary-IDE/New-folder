import { useNavigate } from "react-router-dom";
import { getNextMission } from "../data/missions";
import { useGame } from "../state/GameContext";
import type { MissionId } from "../types/game";

export function useFinishMission() {
  const navigate = useNavigate();
  const { completeMission, startTravel, isCompleted } = useGame();

  return (missionId: MissionId) => {
    const already = isCompleted(missionId);
    if (!already) {
      completeMission(missionId);
    }
    const next = getNextMission(missionId);
    if (next && !already) {
      startTravel(missionId, next);
    }
    navigate("/map");
  };
}
