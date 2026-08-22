import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import { badgeForMission } from "../data/badges";
import { getNextMission } from "../data/missions";
import type { GameProgress, GameState, MissionId, TravelState } from "../types/game";

const STORAGE_KEY = "smart-thing-detective-progress";

const DEFAULT_PROGRESS: GameProgress = {
  hasStarted: false,
  currentMission: "AS-01",
  completedMissions: [],
  unlockedMissions: ["AS-01"],
  badges: [],
  as02Items: [],
  as03Matches: [],
  as04Pledges: [],
};

type Action =
  | { type: "start" }
  | { type: "reset" }
  | { type: "set-current"; missionId: MissionId }
  | { type: "select-as02"; itemId: string }
  | { type: "match-as03"; itemId: string }
  | { type: "pledge-as04"; pledgeId: string }
  | { type: "complete-mission"; missionId: MissionId }
  | { type: "begin-travel"; travel: TravelState }
  | { type: "finish-travel" }
  | { type: "clear-unlock" };

function normalize(progress: Partial<GameProgress>): GameProgress {
  const merged: GameProgress = {
    ...DEFAULT_PROGRESS,
    ...progress,
    unlockedMissions: progress.unlockedMissions?.length ? progress.unlockedMissions : ["AS-01"],
    completedMissions: progress.completedMissions ?? [],
    badges: progress.badges ?? [],
    as02Items: progress.as02Items ?? [],
    as03Matches: progress.as03Matches ?? [],
    as04Pledges: progress.as04Pledges ?? [],
  };

  const unlocked = new Set(merged.unlockedMissions);
  for (const done of merged.completedMissions) {
    const next = getNextMission(done);
    if (next) {
      unlocked.add(next);
    }
  }

  return { ...merged, unlockedMissions: Array.from(unlocked) };
}

function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS;
    }
    return normalize(JSON.parse(raw) as Partial<GameProgress>);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function persist(progress: GameState) {
  const rest: GameProgress = {
    hasStarted: progress.hasStarted,
    currentMission: progress.currentMission,
    completedMissions: progress.completedMissions,
    unlockedMissions: progress.unlockedMissions,
    badges: progress.badges,
    as02Items: progress.as02Items,
    as03Matches: progress.as03Matches,
    as04Pledges: progress.as04Pledges,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "start":
      return { ...state, hasStarted: true };
    case "reset":
      return { ...DEFAULT_PROGRESS, traveling: null, justUnlocked: null };
    case "set-current":
      if (!state.unlockedMissions.includes(action.missionId)) {
        return state;
      }
      return { ...state, currentMission: action.missionId };
    case "select-as02": {
      if (state.completedMissions.includes("AS-02")) {
        return state;
      }
      if (state.as02Items.includes(action.itemId)) {
        return {
          ...state,
          as02Items: state.as02Items.filter((id) => id !== action.itemId),
        };
      }
      if (state.as02Items.length >= 3) {
        return state;
      }
      return { ...state, as02Items: [...state.as02Items, action.itemId] };
    }
    case "match-as03": {
      if (state.completedMissions.includes("AS-03") || state.as03Matches.includes(action.itemId)) {
        return state;
      }
      return { ...state, as03Matches: [...state.as03Matches, action.itemId] };
    }
    case "pledge-as04": {
      if (state.completedMissions.includes("AS-04") || state.as04Pledges.includes(action.pledgeId)) {
        return state;
      }
      return { ...state, as04Pledges: [...state.as04Pledges, action.pledgeId] };
    }
    case "complete-mission": {
      if (state.completedMissions.includes(action.missionId)) {
        return state;
      }
      const next = getNextMission(action.missionId);
      const badge = badgeForMission(action.missionId);
      return {
        ...state,
        completedMissions: [...state.completedMissions, action.missionId],
        badges: badge && !state.badges.includes(badge.id) ? [...state.badges, badge.id] : state.badges,
        currentMission: next ?? action.missionId,
        unlockedMissions: next
          ? Array.from(new Set([...state.unlockedMissions, next]))
          : state.unlockedMissions,
      };
    }
    case "begin-travel":
      return { ...state, traveling: action.travel, justUnlocked: null };
    case "finish-travel": {
      if (!state.traveling) {
        return state;
      }
      return {
        ...state,
        currentMission: state.traveling.to,
        traveling: null,
        justUnlocked: state.traveling.to,
      };
    }
    case "clear-unlock":
      return { ...state, justUnlocked: null };
    default:
      return state;
  }
}

interface GameContextValue {
  state: GameState;
  startAdventure: () => void;
  resetAdventure: () => void;
  visitMission: (missionId: MissionId) => boolean;
  isUnlocked: (missionId: MissionId) => boolean;
  isCompleted: (missionId: MissionId) => boolean;
  toggleSmartThing: (itemId: string) => void;
  markSuperpower: (itemId: string) => void;
  completePledge: (pledgeId: string) => void;
  completeMission: (missionId: MissionId) => void;
  startTravel: (from: MissionId, to: MissionId) => void;
  finishTravel: () => void;
  clearUnlock: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...loadProgress(),
    traveling: null,
    justUnlocked: null,
  }));

  useEffect(() => {
    persist(state);
  }, [state]);

  const value = useMemo<GameContextValue>(() => {
    const unlocked = (missionId: MissionId) => state.unlockedMissions.includes(missionId);
    return {
      state,
      startAdventure: () => dispatch({ type: "start" }),
      resetAdventure: () => {
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "reset" });
      },
      visitMission: (missionId) => {
        if (!unlocked(missionId)) {
          return false;
        }
        dispatch({ type: "set-current", missionId });
        return true;
      },
      isUnlocked: unlocked,
      isCompleted: (missionId) => state.completedMissions.includes(missionId),
      toggleSmartThing: (itemId) => dispatch({ type: "select-as02", itemId }),
      markSuperpower: (itemId) => dispatch({ type: "match-as03", itemId }),
      completePledge: (pledgeId) => dispatch({ type: "pledge-as04", pledgeId }),
      completeMission: (missionId) => dispatch({ type: "complete-mission", missionId }),
      startTravel: (from, to) => dispatch({ type: "begin-travel", travel: { from, to } }),
      finishTravel: () => dispatch({ type: "finish-travel" }),
      clearUnlock: () => dispatch({ type: "clear-unlock" }),
    };
  }, [state]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used inside GameProvider");
  }
  return ctx;
}

export function missionStatus(
  id: MissionId,
  unlocked: MissionId[],
  completed: MissionId[],
  current: MissionId,
) {
  if (completed.includes(id)) {
    return "completed" as const;
  }
  if (id === current && unlocked.includes(id)) {
    return "current" as const;
  }
  if (unlocked.includes(id)) {
    return "current" as const;
  }
  return "locked" as const;
}

