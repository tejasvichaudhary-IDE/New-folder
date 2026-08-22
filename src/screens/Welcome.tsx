import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar } from "../components/Avatar";
import { GameButton } from "../components/GameButton";
import { useGame } from "../state/GameContext";

export function Welcome() {
  const navigate = useNavigate();
  const { state, startAdventure, resetAdventure } = useGame();
  const [confirmReset, setConfirmReset] = useState(false);
  const hasProgress = state.hasStarted || state.completedMissions.length > 0;

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-5 py-10 text-center">
      <img src="/logo.svg" alt="Certily" className="h-12 w-12" />
      <p className="mt-3 text-[14px] font-semibold uppercase tracking-[0.18em] text-lilac">
        Certily AI Campus
      </p>
      <h1 className="mt-2 font-display text-[30px] font-bold text-white">Smart-Thing Detective</h1>
      <div className="mt-6">
        <Avatar state="happy" size="lg" />
      </div>
      <p className="mt-5 max-w-sm text-[18px] text-lilac">Ready to become a Smart-Thing Detective?</p>
      <div className="mt-6 flex w-full flex-col gap-3">
        {hasProgress ? (
          <GameButton
            onClick={() => {
              startAdventure();
              navigate("/map");
            }}
          >
            CONTINUE ADVENTURE →
          </GameButton>
        ) : (
          <GameButton
            onClick={() => {
              startAdventure();
              navigate("/map");
            }}
          >
            START ADVENTURE →
          </GameButton>
        )}
        {hasProgress ? (
          confirmReset ? (
            <div className="rounded-2xl bg-ink p-4 text-left">
              <p className="text-[16px] text-pale">Start over? Your badges and missions will reset.</p>
              <div className="mt-3 flex gap-2">
                <GameButton
                  variant="ghost"
                  className="flex-1"
                  onClick={() => {
                    resetAdventure();
                    setConfirmReset(false);
                  }}
                >
                  Yes, reset
                </GameButton>
                <GameButton className="flex-1" onClick={() => setConfirmReset(false)}>
                  Keep going
                </GameButton>
              </div>
            </div>
          ) : (
            <GameButton variant="danger" onClick={() => setConfirmReset(true)}>
              RESET ADVENTURE
            </GameButton>
          )
        ) : null}
      </div>
    </main>
  );
}
