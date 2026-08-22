import type { SmartThing } from "../types/game";

export const SMART_THINGS: SmartThing[] = [
  { id: "speaker", name: "Smart speaker", icon: "🔊", superpower: "listen" },
  { id: "tv", name: "Smart TV", icon: "📺", superpower: "see" },
  { id: "watch", name: "Smart watch", icon: "⌚", superpower: "see" },
  { id: "tablet", name: "Tablet", icon: "📱", superpower: "answer" },
  { id: "vacuum", name: "Robot vacuum", icon: "🤖", superpower: "see" },
  { id: "console", name: "Game console", icon: "🎮", superpower: "answer" },
  { id: "camera", name: "Smart camera", icon: "📷", superpower: "see" },
  { id: "doorbell", name: "Smart doorbell", icon: "🚪", superpower: "see" },
];

export const SUPERPOWERS = [
  {
    id: "listen" as const,
    label: "LISTEN",
    icon: "👂",
    hint: "This helper hears sounds or voices.",
  },
  {
    id: "see" as const,
    label: "SEE",
    icon: "👁",
    hint: "This helper looks at pictures or the room.",
  },
  {
    id: "answer" as const,
    label: "ANSWER",
    icon: "💬",
    hint: "This helper can reply or play along.",
  },
];
