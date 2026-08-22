import { AvatarDialogue } from "../components/AvatarDialogue";
import { AdventureMap } from "../components/AdventureMap";
import { BadgeCollection } from "../components/BadgeCollection";
import { GameHeader } from "../components/GameHeader";

export function MapScreen() {
  return (
    <div className="min-h-dvh">
      <GameHeader showBadges={false} />
      <main className="mx-auto max-w-6xl px-4 py-5">
        <AvatarDialogue line="Ready, detective? Pick a glowing stop on the path!" state="pointing" />
        <div className="mt-4">
          <AdventureMap />
        </div>
        <section className="mt-5 rounded-3xl bg-ink p-4 card-glow">
          <h2 className="font-display text-[22px] font-bold">Your badges</h2>
          <p className="mt-1 text-[16px] text-lilac">Earn stars as you finish each mission.</p>
          <div className="mt-3">
            <BadgeCollection />
          </div>
        </section>
      </main>
    </div>
  );
}
