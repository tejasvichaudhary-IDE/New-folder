import { useState } from "react";
import { PLEDGES } from "../data/pledges";
import { GameHeader } from "../components/GameHeader";
import { AvatarDialogue } from "../components/AvatarDialogue";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { PledgeCard } from "../components/PledgeCard";
import { GameButton } from "../components/GameButton";
import { CompletionModal } from "../components/CompletionModal";
import { SparkleBurst } from "../components/TravelAnimation";
import { useGame } from "../state/GameContext";
import { useFinishMission } from "./useFinishMission";

export function AS04() {
  const { state, completePledge, isCompleted } = useGame();
  const finish = useFinishMission();
  const [openId, setOpenId] = useState<string | null>(PLEDGES[0].id);
  const [showComplete, setShowComplete] = useState(false);
  const count = state.as04Pledges.length;
  const allDone = count === 4;
  const doneMission = isCompleted("AS-04");

  const openPledge = PLEDGES.find((item) => item.id === openId);
  const line = allDone
    ? "Fantastic detective work! You know four smart ways to stay safe and kind!"
    : openPledge && state.as04Pledges.includes(openPledge.id)
      ? openPledge.avatarLine
      : "Tap a card, then press GOT IT.";

  return (
    <div className="relative min-h-dvh">
      {allDone ? <SparkleBurst /> : null}
      <GameHeader />
      <main className="mx-auto max-w-3xl px-4 py-5">
        <h1 className="font-display text-[28px] font-bold">Kind & Safe Pledge</h1>
        <div className="mt-4">
          <AvatarDialogue line={line} state={allDone ? "celebrating" : "encouraging"} />
        </div>
        <div className="mt-4">
          <ProgressIndicator label="KIND & SAFE" value={count} total={4} />
        </div>
        <div className="mt-4 grid gap-3">
          {PLEDGES.map((pledge) => (
            <PledgeCard
              key={pledge.id}
              pledge={pledge}
              done={state.as04Pledges.includes(pledge.id)}
              open={openId === pledge.id}
              onOpen={() => setOpenId(pledge.id)}
              onGotIt={() => {
                completePledge(pledge.id);
                const next = PLEDGES.find((item) => !state.as04Pledges.includes(item.id) && item.id !== pledge.id);
                setOpenId(next?.id ?? pledge.id);
              }}
            />
          ))}
        </div>
        {allDone ? (
          <GameButton
            className="mt-5 w-full sm:w-auto"
            onClick={() => {
              if (doneMission) {
                finish("AS-04");
                return;
              }
              setShowComplete(true);
            }}
          >
            CONTINUE →
          </GameButton>
        ) : null}
      </main>
      {showComplete ? (
        <CompletionModal
          title="KIND & SAFE"
          message="Fantastic detective work! You know four smart ways to stay safe and kind!"
          badgeTitle="Kind & Safe Detective"
          badgeIcon="🏅"
          summary={["Ask a grown-up", "Keep it private", "Be polite", "AI is a helper"]}
          extra={<p className="mt-3 text-[18px] text-lilac">4 smart promises complete!</p>}
          onContinue={() => {
            setShowComplete(false);
            finish("AS-04");
          }}
        />
      ) : null}
    </div>
  );
}
