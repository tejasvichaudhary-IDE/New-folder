import { useMemo, useState } from "react";
import { SMART_THINGS, SUPERPOWERS } from "../data/smartThings";
import { GameHeader } from "../components/GameHeader";
import { AvatarDialogue } from "../components/AvatarDialogue";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { SuperpowerCard } from "../components/SuperpowerCard";
import { GameButton } from "../components/GameButton";
import { CompletionModal } from "../components/CompletionModal";
import { useGame } from "../state/GameContext";
import { useFinishMission } from "./useFinishMission";
import type { Superpower } from "../types/game";

export function AS03() {
  const { state, markSuperpower, isCompleted } = useGame();
  const finish = useFinishMission();
  const [showComplete, setShowComplete] = useState(false);
  const [guess, setGuess] = useState<Superpower | null>(null);
  const [wrong, setWrong] = useState(false);

  const items = useMemo(() => {
    const picked = SMART_THINGS.filter((item) => state.as02Items.includes(item.id));
    return picked.length === 3 ? picked : SMART_THINGS.slice(0, 3);
  }, [state.as02Items]);

  const current = items.find((item) => !state.as03Matches.includes(item.id)) ?? items[items.length - 1];
  const allDone = items.every((item) => state.as03Matches.includes(item.id));
  const completedMission = isCompleted("AS-03");

  const line = wrong
    ? "Almost! Think about what this device can do."
    : allDone
      ? "Awesome! You know what smart things can do."
      : guess && current && guess === current.superpower
        ? "Yes! That's its superpower!"
        : "Name its superpower!";

  function choose(id: Superpower) {
    if (!current || allDone) {
      return;
    }
    setGuess(id);
    if (id === current.superpower) {
      setWrong(false);
      const itemId = current.id;
      window.setTimeout(() => {
        markSuperpower(itemId);
        setGuess(null);
      }, 550);
    } else {
      setWrong(true);
    }
  }

  return (
    <div className="min-h-dvh">
      <GameHeader />
      <main className="mx-auto max-w-3xl px-4 py-5">
        <h1 className="font-display text-[28px] font-bold">Name Its Superpower</h1>
        <div className="mt-4">
          <AvatarDialogue
            line={line}
            state={wrong ? "thinking" : allDone ? "celebrating" : "encouraging"}
          />
        </div>
        <div className="mt-4">
          <ProgressIndicator label="SUPERPOWERS" value={state.as03Matches.length} total={3} />
        </div>
        {current ? (
          <section className="mt-5 rounded-3xl bg-ink p-5 text-center card-glow">
            <p className="text-[14px] uppercase tracking-wide text-cyan">This smart thing</p>
            <p className="mt-2 text-[32px]" aria-hidden>
              {current.icon}
            </p>
            <h2 className="font-display text-[24px] font-bold">{current.name}</h2>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {SUPERPOWERS.map((power) => {
                const isCurrentGuess = guess === power.id;
                const result = isCurrentGuess
                  ? power.id === current.superpower
                    ? "correct"
                    : "incorrect"
                  : allDone || state.as03Matches.includes(current.id)
                    ? power.id === current.superpower
                      ? "correct"
                      : null
                    : null;
                return (
                  <SuperpowerCard
                    key={power.id}
                    icon={power.icon}
                    label={power.label}
                    result={result}
                    disabled={allDone}
                    onSelect={() => choose(power.id)}
                  />
                );
              })}
            </div>
          </section>
        ) : null}
        <GameButton
          className="mt-5 w-full sm:w-auto"
          disabled={!allDone}
          onClick={() => {
            if (completedMission) {
              finish("AS-03");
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
          title="3 / 3 SUPERPOWERS"
          message="You're getting closer! Next stop: kind and safe promises."
          badgeTitle="Superpower Scout"
          badgeIcon="💫"
          onContinue={() => {
            setShowComplete(false);
            finish("AS-03");
          }}
        />
      ) : null}
    </div>
  );
}
