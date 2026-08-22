import type { MissionDefinition, MissionId } from "../types/game";

export const MISSIONS: MissionDefinition[] = [
  {
    id: "AS-01",
    title: "Mission Brief",
    shortTitle: "Brief",
    type: "brief",
    icon: "🏠",
    mapLabel: "Home Base",
    description: "Meet Illy and start your first detective mission.",
  },
  {
    id: "AS-02",
    title: "Find & Log 3 Smart Things",
    shortTitle: "Find 3",
    type: "collect",
    icon: "🏙️",
    mapLabel: "Smart Street",
    description: "Spot three smart things from a friendly gallery.",
  },
  {
    id: "AS-03",
    title: "Name Its Superpower",
    shortTitle: "Superpower",
    type: "match",
    icon: "🔎",
    mapLabel: "Clue Lab",
    description: "Match each smart thing to what it can do.",
  },
  {
    id: "AS-04",
    title: "Kind & Safe Pledge",
    shortTitle: "Kind & Safe",
    type: "pledge",
    icon: "🛡️",
    mapLabel: "Safety Fort",
    description: "Learn four kind and safe detective promises.",
  },
  {
    id: "AS-05",
    title: "Next Detective Mission",
    shortTitle: "Next",
    type: "coming-soon",
    icon: "⭐",
    mapLabel: "Star Plaza",
    description: "A new adventure is waiting.",
  },
];

export const MISSION_ORDER: MissionId[] = ["AS-01", "AS-02", "AS-03", "AS-04", "AS-05"];

export function getMission(id: MissionId): MissionDefinition {
  const mission = MISSIONS.find((item) => item.id === id);
  if (!mission) {
    throw new Error(`Unknown mission: ${id}`);
  }
  return mission;
}

export function getNextMission(id: MissionId): MissionId | null {
  const index = MISSION_ORDER.indexOf(id);
  if (index < 0 || index === MISSION_ORDER.length - 1) {
    return null;
  }
  return MISSION_ORDER[index + 1];
}
