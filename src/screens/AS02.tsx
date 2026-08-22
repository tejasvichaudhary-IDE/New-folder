import { useMemo, useState } from "react";
import { SMART_THINGS } from "../data/smartThings";
import { GameHeader } from "../components/GameHeader";
import { AvatarDialogue } from "../components/AvatarDialogue";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { SmartThingCard } from "../components/SmartThingCard";
import { GameButton } from "../components/GameButton";
import { CompletionModal } from "../components/CompletionModal";
import { useGame } from "../state/GameContext";
import { useFinishMission } from "./useFinishMission";

export function AS02() {
  const { state, toggleSmartThing, isCompleted } = useGame();
  const finish = useFinishMission();
  const [showComplete, setShowComplete] = useState(false);
  const selected = state.as02Items;
  const done = isCompleted("AS-02");

  const board = useMemo(
    () => SMART_THINGS.filter((item) => selected.includes(item.id)),
    [selected],
  );

  const line =
    selected.length === 3
      ? "Found three! Great detective work!"
      : selected.length === 0
        ? "Tap three smart things for your evidence board."
        : "You're getting closer!";

  return (
    <div className="min-h-dvh">
      <GameHeader />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <h1 className="font-display text-[28px] font-bold">Find & Log 3 Smart Things</h1>
        <div className="mt-4">
          <AvatarDialogue
            line={line}
            state={selected.length === 3 ? "celebrating" : selected.length ? "encouraging" : "pointing"}
          />
        </div>
        <div className="mt-4">
          <ProgressIndicator label="SMART THINGS FOUND" value={selected.length} total={3} />
        </div>
        <section className="mt-4 rounded-3xl bg-deep/60 p-4 card-glow" aria-label="Evidence board">
          <p className="text-[14px] font-semibold uppercase tracking-wide text-cyan">Evidence board</p>
          <div className="mt-3 flex min-h-20 flex-wrap gap-2">
            {board.length === 0 ? (
              <p className="text-[16px] text-slate">Your three finds will land here.</p>
            ) : (
              board.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-2xl bg-purple/40 px-3 py-2 text-[16px]"
                >
                  <span aria-hidden>{item.icon}</span>
                  {item.name}
                  <span className="text-success">✓</span>
                </span>
              ))
            )}
          </div>
        </section>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SMART_THINGS.map((item) => (
            <SmartThingCard
              key={item.id}
              name={item.name}
              icon={item.icon}
              selected={selected.includes(item.id)}
              disabled={done || (selected.length >= 3 && !selected.includes(item.id))}
              onSelect={() => toggleSmartThing(item.id)}
            />
          ))}
        </div>
        <GameButton
          className="mt-5 w-full sm:w-auto"
          disabled={selected.length < 3}
          onClick={() => {
            if (done) {
              finish("AS-02");
              return;
            }
            setShowComplete(true);
          }}
        >
          CONTINUE →
        </GameButton>
      </main>
      {showComplete ? (
        <CompletionModal
          title="You logged three smart things"
          message="You found it! Let's name their superpowers."
          badgeTitle="Smart Finder"
          badgeIcon="🔎"
          onContinue={() => {
            setShowComplete(false);
            finish("AS-02");
          }}
        />
      ) : null}
    </div>
  );
}
