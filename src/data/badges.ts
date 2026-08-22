import type { BadgeDefinition } from "../types/game";

export const BADGES: BadgeDefinition[] = [
  {
    id: "brief-star",
    missionId: "AS-01",
    title: "Mission Starter",
    icon: "⭐",
  },
  {
    id: "finder",
    missionId: "AS-02",
    title: "Smart Finder",
    icon: "🔎",
  },
  {
    id: "superpower",
    missionId: "AS-03",
    title: "Superpower Scout",
    icon: "💫",
  },
  {
    id: "kind-safe",
    missionId: "AS-04",
    title: "Kind & Safe Detective",
    icon: "🏅",
  },
];

export function badgeForMission(missionId: BadgeDefinition["missionId"]) {
  return BADGES.find((badge) => badge.missionId === missionId);
}
