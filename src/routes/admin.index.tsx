import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, ListChecks, Table2, Trophy, Users } from "lucide-react";
import { PageHeader, StatTile, formatPoints } from "@/components/ui-kit";
import { mockPhotosService, mockRankingService, mockScoreService, mockTablesService, mockTasksService, mockUsersService } from "@/services";
import { useAppState } from "@/store/appStore";
import { formatTime } from "@/data/eventClock";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Painel do cerimonial — Ana & Léo" }, { name: "description", content: "Visão geral da pontuação e das atividades da festa." }, { property: "og:title", content: "Painel do cerimonial — Ana & Léo" }, { property: "og:description", content: "Acompanhe convidados, mesas, pontos e fotos da festa." }] }),
  component: Dashboard,
});
function Dashboard() {
  useAppState();
  const top = mockRankingService.getIndividualRanking().slice(0, 5);
  const recent = mockScoreService.history().slice(0, 6);
  return <div><PageHeader eyebrow="Visão geral" title="Dashboard" /><div className="grid grid-cols-2 gap-3 xl:grid-cols-5"><StatTile label="Convidados" value={mockUsersService.listGuests().length} /><StatTile label="Mesas" value={mockTablesService.list().length} /><StatTile label="Pontos" value={formatPoints(mockScoreService.totalDistributed())} tone="brand" /><StatTile label="Fotos" value={mockPhotosService.list().length} /><StatTile label="Tarefas" value={mockTasksService.totalCompletions()} /></div><div className="mt-6 grid gap-6 xl:grid-cols-2"><section><h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold"><Trophy className="h-5 w-5 text-brand" /> Ranking atual</h2><ul className="space-y-2">{top.map((r) => <li key={r.userId} className="flex items-center justify-between border border-border p-3"><span><strong>{r.position}º {r.name}</strong><small className="block text-muted-foreground">{r.tableName}</small></span><strong>{formatPoints(r.points)}</strong></li>)}</ul><Link to="/admin/ranking" className="mt-3 inline-block font-bold text-brand">Ver ranking completo</Link></section><section><h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold"><ListChecks className="h-5 w-5 text-brand" /> Últimas pontuações</h2><ul className="space-y-2">{recent.map((e) => { const u=mockUsersService.getById(e.userId); return <li key={e.id} className="grid grid-cols-[3rem_1fr_auto] gap-2 border-b border-border py-3"><span>{formatTime(e.date)}</span><span><strong className="block">{u?.name}</strong><small>{e.activityName}</small></span><strong className="text-brand">+{e.points}</strong></li>; })}</ul></section></div><div className="mt-8 grid grid-cols-3 gap-3"><Link to="/admin/usuarios" className="metro-tile p-4"><Users className="text-brand" /><b className="mt-2 block">Usuários</b></Link><Link to="/admin/mesas" className="metro-tile p-4"><Table2 className="text-brand" /><b className="mt-2 block">Mesas</b></Link><Link to="/admin/fotos" className="metro-tile p-4"><Camera className="text-brand" /><b className="mt-2 block">Fotos</b></Link></div></div>;
}