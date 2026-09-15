import { useState } from "react";
import { mockRankingService } from "@/services";
import { formatPoints } from "@/components/ui-kit";
import { cn } from "@/lib/utils";

export function AdminRanking() {
  const [tab, setTab] = useState<"individual" | "mesa">("individual");
  const individual = mockRankingService.getIndividualRanking();
  const mesas = mockRankingService.getTableRanking();
  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-1 bg-muted p-1">
        <button onClick={() => setTab("individual")} className={cn("py-3 font-display font-bold uppercase", tab === "individual" && "bg-brand text-primary-foreground")}>Individual</button>
        <button onClick={() => setTab("mesa")} className={cn("py-3 font-display font-bold uppercase", tab === "mesa" && "bg-brand text-primary-foreground")}>Por mesa</button>
      </div>
      <ul className="space-y-2">
        {(tab === "individual" ? individual : mesas).map((row) => {
          const isUser = "userId" in row;
          return (
            <li key={isUser ? row.userId : row.tableId} className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border border-border bg-card p-4">
              <span className="font-display text-xl font-extrabold text-brand">{row.position}º</span>
              <span><strong className="block">{isUser ? row.name : row.name}</strong><small className="text-muted-foreground">{isUser ? row.tableName : `${row.guests} convidados`}</small></span>
              <strong className="font-display text-lg tabular-nums">{formatPoints(isUser ? row.points : row.average)}</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}