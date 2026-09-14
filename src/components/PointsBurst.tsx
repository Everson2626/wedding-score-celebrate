import { useEffect, useState } from "react";

type Burst = { id: number; points: number; label?: string | undefined };

let counter = 0;
const listeners = new Set<(b: Burst) => void>();

/** Fire the "+200 PONTOS!" celebration anywhere in the app. */
export function showPointsBurst(points: number, label?: string) {
  counter += 1;
  const burst: Burst = { id: counter, points, label };
  listeners.forEach((l) => l(burst));
}

export function PointsBurstHost() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    const listener = (b: Burst) => {
      setBursts((prev) => [...prev, b]);
      setTimeout(() => setBursts((prev) => prev.filter((p) => p.id !== b.id)), 1800);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3">
      {bursts.map((b) => (
        <div
          key={b.id}
          className="animate-points-pop bg-brand px-8 py-5 text-center text-primary-foreground"
        >
          <div className="font-display text-4xl font-extrabold tabular-nums">
            +{b.points.toLocaleString("pt-BR")}
          </div>
          <div className="eyebrow text-primary-foreground/90">{b.label ?? "Pontos"}</div>
        </div>
      ))}
    </div>
  );
}
