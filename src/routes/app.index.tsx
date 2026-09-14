import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Gamepad2, ListChecks, QrCode, Trophy, LogOut } from "lucide-react";
import { useSession } from "@/hooks/useSession";
import { formatPoints } from "@/components/ui-kit";
import { mockTasksService, mockUsersService } from "@/services";
import { useAppState } from "@/store/appStore";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Início — Pontuação da Festa" },
      { name: "description", content: "Sua pontuação, sua posição no ranking e as atividades disponíveis na festa." },
      { property: "og:title", content: "Início — Pontuação da Festa" },
      { property: "og:description", content: "Acompanhe seus pontos e participe das brincadeiras do casamento." },
    ],
  }),
  component: Home,
});

const atalhos = [
  { to: "/app/quiz", label: "Quiz", icon: Gamepad2 },
  { to: "/app/fotos", label: "Tirar foto", icon: Camera },
  { to: "/app/tarefas", label: "Tarefas", icon: ListChecks },
  { to: "/app/ranking", label: "Ranking", icon: Trophy },
  { to: "/app/qr", label: "Meu QR Code", icon: QrCode },
] as const;

function Home() {
  const { user, table, points, position } = useSession();
  const state = useAppState();
  if (!user) return null;

  const tarefas = mockTasksService.listActive();
  const concluidas = mockTasksService.completionsOf(user.id);
  const pendentes = tarefas.filter((t) => t.accumulative || !concluidas.some((c) => c.taskId === t.id));

  return (
    <div className="animate-rise-in">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <p className="eyebrow">{table?.name ?? "Sem mesa"}</p>
          <h1 className="truncate font-display text-xl font-bold">{user.name}</h1>
        </div>
        <button
          onClick={() => mockUsersService.signOut()}
          aria-label="Sair"
          className="grid h-11 w-11 shrink-0 place-items-center border border-border text-muted-foreground"
        >
          <LogOut className="h-5 w-5" aria-hidden />
        </button>
      </header>

      <section className="mt-5 bg-brand p-7 text-primary-foreground">
        <p className="eyebrow text-primary-foreground/80">Minha pontuação</p>
        <p className="font-display text-6xl font-extrabold tabular-nums">{formatPoints(points)}</p>
        <p className="eyebrow text-primary-foreground/80">Pontos</p>
        <div className="mt-5 flex items-center gap-4 border-t border-primary-foreground/25 pt-4">
          <p className="font-display text-2xl font-extrabold">{position}º</p>
          <p className="text-sm text-primary-foreground/85">
            lugar no ranking individual entre {state.users.filter((u) => u.role === "guest").length} convidados
          </p>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="eyebrow">Acesso rápido</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {atalhos.map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.to}
                to={a.to}
                className="metro-tile flex h-28 flex-col justify-between p-4 hover:border-brand"
              >
                <Icon className="h-6 w-6 text-brand" aria-hidden />
                <span className="font-display text-base font-bold">{a.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="eyebrow">Atividades disponíveis</h2>
        <ul className="mt-3 space-y-2">
          {pendentes.slice(0, 5).map((task) => (
            <li key={task.id} className="metro-tile flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate font-semibold">{task.name}</p>
                <p className="truncate text-sm text-muted-foreground">{task.description}</p>
              </div>
              <span className="shrink-0 bg-brand-soft px-3 py-1 font-display text-sm font-bold text-brand">
                +{task.points}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
