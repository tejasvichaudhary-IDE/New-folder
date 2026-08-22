import { useEffect, useMemo, useState } from "react";
import { Avatar } from "./Avatar";

interface TravelAnimationProps {
  playing: boolean;
  fromIndex: number;
  toIndex: number;
  total: number;
  onDone: () => void;
}

export function TravelAnimation({ playing, fromIndex, toIndex, total, onDone }: TravelAnimationProps) {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing) {
      return;
    }
    setT(0);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 1400);
      setT(next);
      if (next < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        onDone();
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, fromIndex, toIndex, onDone]);

  if (!playing) {
    return null;
  }

  const start = fromIndex / Math.max(total - 1, 1);
  const end = toIndex / Math.max(total - 1, 1);
  const x = (start + (end - start) * t) * 100;

  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 h-24" aria-hidden>
      <div className="absolute -translate-x-1/2" style={{ left: `${x}%`, top: 0 }}>
        <Avatar state="travelling" size="sm" />
      </div>
    </div>
  );
}

export function SparkleBurst() {
  const bits = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: `${8 + ((i * 17) % 84)}%`,
        delay: `${(i % 6) * 0.08}s`,
        color: i % 3 === 0 ? "#57F0EE" : i % 3 === 1 ? "#8A7BBB" : "#FFFFFF",
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {bits.map((bit) => (
        <span
          key={bit.id}
          className="absolute top-8 h-2 w-2 rounded-full"
          style={{
            left: bit.left,
            background: bit.color,
            animation: `confetti-fall 1.4s ease-out ${bit.delay} both`,
          }}
        />
      ))}
    </div>
  );
}
