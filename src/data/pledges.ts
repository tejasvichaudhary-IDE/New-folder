import type { Pledge } from "../types/game";

export const PLEDGES: Pledge[] = [
  {
    id: "ask",
    icon: "👨‍👩‍👧",
    title: "ASK A GROWN-UP",
    text: "Ask before trying something new.",
    example: "Not sure what something does? Ask first!",
    avatarLine: "Grown-ups help keep us safe!",
  },
  {
    id: "private",
    icon: "🔒",
    title: "KEEP IT PRIVATE",
    text: "Keep private information private.",
    example: "Password, address, and personal information stay private.",
    avatarLine: "That's right! Some information should stay private.",
  },
  {
    id: "polite",
    icon: "💛",
    title: "BE POLITE",
    text: "Use kind and respectful words.",
    example: "Please, thank you, and kind words!",
    avatarLine: "Kind words are a superpower too!",
  },
  {
    id: "helper",
    icon: "🛡️",
    title: "AI IS A HELPER",
    text: "AI can help us, but AI is not a person.",
    example: "Smart helpers can answer questions, but people are still important.",
    avatarLine: "Exactly! AI is a helpful tool.",
  },
];
