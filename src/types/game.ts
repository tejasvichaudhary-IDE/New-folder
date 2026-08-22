export type MissionId = "AS-01" | "AS-02" | "AS-03" | "AS-04" | "AS-05";

export type MissionStatus = "locked" | "current" | "completed";

export type AvatarState =
  | "idle"
  | "happy"
  | "pointing"
  | "thinking"
  | "encouraging"
  | "celebrating"
  | "travelling";

export type Superpower = "listen" | "see" | "answer";

export type ScreenId = "welcome" | "map" | "mission" | "as05";

export interface MissionDefinition {
  id: MissionId;
  title: string;
  shortTitle: string;
  type: "brief" | "collect" | "match" | "pledge" | "coming-soon";
  icon: string;
  mapLabel: string;
  description: string;
}

export interface SmartThing {
  id: string;
  name: string;
  icon: string;
  superpower: Superpower;
}

export interface Pledge {
  id: string;
  icon: string;
  title: string;
  text: string;
  example: string;
  avatarLine: string;
}

export interface BadgeDefinition {
  id: string;
  missionId: MissionId;
  title: string;
  icon: string;
}

export interface TravelState {
  from: MissionId;
  to: MissionId;
}

export interface GameProgress {
  hasStarted: boolean;
  currentMission: MissionId;
  completedMissions: MissionId[];
  unlockedMissions: MissionId[];
  badges: string[];
  as02Items: string[];
  as03Matches: string[];
  as04Pledges: string[];
}

export interface GameState extends GameProgress {
  traveling: TravelState | null;
  justUnlocked: MissionId | null;
}
