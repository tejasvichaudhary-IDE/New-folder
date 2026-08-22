import { useState } from "react";
import { GameHeader } from "../components/GameHeader";
import { AvatarDialogue } from "../components/AvatarDialogue";
import { MissionCard } from "../components/MissionCard";
import { GameButton } from "../components/GameButton";
import { CompletionModal } from "../components/CompletionModal";
import { useGame } from "../state/GameContext";
import { useFinishMission } from "./useFinishMission";

export function AS01() {
  const { isCompleted } = useGame();
  const finish = useFinishMission();
  const [showComplete, setShowComplete] = useState(false);
  const done = isCompleted("AS-01");

  return (
    <div className="min-h-dvh">
      <GameHeader />
      <main className="mx-auto max-w-3xl px-4 py-5">
        <h1 className="font-display text-[28px] font-bold">Mission Brief</h1>
        <div className="mt-4">
          <AvatarDialogue line="Your first detective mission is here!" state="pointing" />
        </div>
        <div className="mt-5">
          <MissionCard title="Find THREE smart things in your home.">
            <p>Find three smart things in your home with a grown-up.</p>
            <p className="mt-3 rounded-2xl bg-deep px-3 py-3 text-[16px] text-pale">
              Explore only the rooms and devices you're happy to show.
            </p>
            <p className="mt-3 text-[14px] text-slate">
              This is a real-world look-around. Do not type secrets or upload photos.
            </p>
          </MissionCard>
        </div>
        <GameButton
          className="mt-5 w-full sm:w-auto"
          onClick={() => {
            if (done) {
              finish("AS-01");
              return;
            }
            setShowComplete(true);
          }}
        >
          I'M READY →
        </GameButton>
      </main>
      {showComplete ? (
        <CompletionModal
          title="Mission Brief complete"
          message="Great job! Off to Smart Street we go!"
          badgeTitle="Mission Starter"
          badgeIcon="⭐"
          onContinue={() => {
            setShowComplete(false);
            finish("AS-01");
          }}
        />
      ) : null}
    </div>
  );
}
