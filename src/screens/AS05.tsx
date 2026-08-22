import { GameHeader } from "../components/GameHeader";
import { AvatarDialogue } from "../components/AvatarDialogue";
import { MissionCard } from "../components/MissionCard";
import { GameButton } from "../components/GameButton";
import { useNavigate } from "react-router-dom";

export function AS05() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh">
      <GameHeader />
      <main className="mx-auto max-w-3xl px-4 py-5">
        <h1 className="font-display text-[28px] font-bold">Star Plaza</h1>
        <div className="mt-4">
          <AvatarDialogue line="Your next detective mission is ready!" state="happy" />
        </div>
        <div className="mt-5">
          <MissionCard eyebrow="⭐ COMING SOON" title="A new case is on the way.">
            <p>You unlocked Star Plaza. More clues will land here next time.</p>
          </MissionCard>
        </div>
        <GameButton className="mt-5" onClick={() => navigate("/map")}>
          BACK TO MAP
        </GameButton>
      </main>
    </div>
  );
}
