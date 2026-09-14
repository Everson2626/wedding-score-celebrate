import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSession } from "@/hooks/useSession";
import { mockRankingService } from "@/services";
import { formatPoints, PageHeader } from "@/components/ui-kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking — Pontuação da Festa" },
      { name: "description", content: "Ranking individual dos convidados e ranking das mesas por média de pontos." },
      { property: "og:title", content: "Ranking — Pontuação da Festa" },
      { property: "og:description", content: "Veja quem está liderando a disputa da festa de casamento." },
    ],
  }),
  component: RankingPage,
});

const medalha = ["bg-gold", "bg-silver", "bg-bronze"];

function RankingPage() {
  const { user } = useSession();
  const [tab, setTab] = useState<"individual" | "mesa">("individual");
  const individual = mockRankingService.getIndividualRanking();
  const mesas = mockRankingService.getTableRanking();

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Disputa ao vivo" title="Ranking" />

      <div className="grid grid-cols-2 gap-1 bg-muted p-1">
        {(["individual", "mesa"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "py-3 font-display text-sm font-bold uppercase tracking-wide",
              tab === t ? "bg-brand text-primary-foreground" : "text-muted-foreground",
            )}
          >
            {t === "individual" ? "Individual" : "Por mesa"}
          </button>
        ))}
      </div>

      {tab === "individual" ? (
        <>
          <div className="mt-5 grid grid-cols-3 items-end gap-2">
            {[individual[1], individual[0], individual[2]].map((r, i) =>
              r ? (
                <div
                  key={r.userId}
                  className={cn(
                    "metro-tile flex flex-col items-center justify-end p-3 text-center",
                    i === 1 ? "h-40 border-brand" : "h-32",
                  )}
                >
                  <div
                    className={cn(
                      "grid h-9 w-9 place-items-center font-display text-base font-extrabold text-foreground",
                      medalha[r.position - 1],
                    )}
                  >
                    {r.position}
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs font-semibold leading-tight">{r.name}</p>
                  <p className="font-display text-lg font-extrabold tabular-nums text-brand">
                    {formatPoints(r.points)}
                  </p>
                </div>
              ) : (
                <div key={i} />
              ),
            )}
          </div>

          <ul className="mt-4 space-y-1">
            {individual.map((r) => (
              <li
                key={r.userId}
                className={cn(
                  "grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 border p-3",
                  r.userId === user?.id ? "border-brand bg-brand-soft" : "border-border bg-card",
                )}
              >
                <span className="font-display text-lg font-extrabold tabular-nums text-muted-foreground">
                  {r.position}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{r.name}</span>
                  <span className="block text-xs text-muted-foreground">{r.tableName}</span>
                </span>
                <span className="font-display text-lg font-extrabold tabular-nums">
                  {formatPoints(r.points)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="mt-5 text-sm text-muted-foreground">
            O ranking das mesas usa a <strong className="text-foreground">média</strong> de pontos por
            convidado.
          </p>
          <ul className="mt-3 space-y-2">
            {mesas.map((m) => (
              <li
                key={m.tableId}
                className={cn(
                  "grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 border p-4",
                  m.position === 1 ? "border-brand bg-brand-soft" : "border-border bg-card",
                )}
              >
                <span className="font-display text-xl font-extrabold tabular-nums text-brand">
                  {m.position}º
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-bold">{m.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {m.guests} convidados · {formatPoints(m.total)} pontos no total
                  </span>
                </span>
                <span className="text-right">
                  <span className="block font-display text-xl font-extrabold tabular-nums">
                    {formatPoints(m.average)}
                  </span>
                  <span className="eyebrow">média</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
