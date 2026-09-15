import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Repeat, ScanLine, X } from "lucide-react";
import { toast } from "sonner";
import { BigButton, Chip, EmptyState, PageHeader, Tile, formatPoints } from "@/components/ui-kit";
import { QrScannerMock, type ScanOption } from "@/components/QrScannerMock";
import { showPointsBurst } from "@/components/PointsBurst";
import { mockTasksService } from "@/services";
import { useSession } from "@/hooks/useSession";
import type { Task } from "@/types";

export const Route = createFileRoute("/app/tarefas")({
  head: () => ({
    meta: [
      { title: "Tarefas — Pontuação da Festa" },
      { name: "description", content: "Escaneie os QR Codes espalhados pelo salão e complete tarefas para ganhar pontos." },
      { property: "og:title", content: "Tarefas — Pontuação da Festa" },
      { property: "og:description", content: "Dance, cumprimente os noivos e some pontos com as tarefas." },
    ],
  }),
  component: Tarefas,
});

function Tarefas() {
  const { user, state } = useSession();
  const [scanning, setScanning] = useState(false);
  const [found, setFound] = useState<Task | null>(null);

  if (!user) return null;

  const tasks = mockTasksService.list();
  const active = tasks.filter((t) => t.active);
  void state;

  const options: ScanOption[] = active.map((t) => ({
    code: t.qrCode,
    label: t.name,
    hint: `${formatPoints(t.points)} pontos · ${t.qrCode}`,
  }));

  function handleScan(code: string) {
    const task = mockTasksService.getByQrCode(code);
    if (!task) {
      toast.error("Código não encontrado", { description: "Tente outro QR Code da lista." });
      return;
    }
    setFound(task);
    setScanning(false);
  }

  function complete(task: Task) {
    if (!user) return;
    const result = mockTasksService.completeTask(user.id, task.id);
    if (!result.ok) {
      toast.error(
        result.reason === "already-done" ? "Tarefa já concluída" : "Tarefa indisponível",
        { description: result.reason === "already-done" ? "Esta tarefa vale apenas uma vez." : "Fale com a equipe da festa." },
      );
      setFound(null);
      return;
    }
    showPointsBurst(result.points, task.name);
    toast.success("Tarefa concluída!");
    setFound(null);
  }

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Ganhe pontos" title="Tarefas" />

      {scanning ? (
        <div className="space-y-4">
          <QrScannerMock
            options={options}
            onScan={handleScan}
            title="Escanear tarefa"
            description="Aponte a câmera para o QR Code da tarefa. Nesta demonstração, escolha um código abaixo."
          />
          <BigButton variant="ghost" onClick={() => setScanning(false)}>
            <X className="h-5 w-5" aria-hidden /> Fechar scanner
          </BigButton>
        </div>
      ) : (
        <BigButton onClick={() => setScanning(true)}>
          <ScanLine className="h-5 w-5" aria-hidden /> Escanear tarefa
        </BigButton>
      )}

      {found ? (
        <Tile className="mt-4 border-brand">
          <p className="eyebrow text-brand">Tarefa encontrada</p>
          <p className="mt-1 font-display text-xl font-bold">{found.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{found.description}</p>
          <p className="mt-3 font-display text-3xl font-extrabold tabular-nums text-brand">
            +{formatPoints(found.points)}
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <BigButton onClick={() => complete(found)}>Concluir tarefa</BigButton>
            <BigButton variant="ghost" onClick={() => setFound(null)}>
              Cancelar
            </BigButton>
          </div>
        </Tile>
      ) : null}

      <h2 className="mt-8 font-display text-lg font-bold">Todas as tarefas</h2>
      <div className="mt-3 space-y-3">
        {active.length === 0 ? (
          <EmptyState title="Nenhuma tarefa ativa" description="A equipe libera novas tarefas durante a festa." />
        ) : null}
        {tasks.map((task) => {
          const done = mockTasksService.hasCompleted(user.id, task.id);
          return (
            <Tile key={task.id} className={done && !task.accumulative ? "opacity-70" : ""}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold">{task.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{task.description}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Chip active>{formatPoints(task.points)} pts</Chip>
                    {task.accumulative ? (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Repeat className="h-3.5 w-3.5" aria-hidden /> Acumulativa
                      </span>
                    ) : null}
                    {!task.active ? <Chip>Inativa</Chip> : null}
                  </div>
                </div>
                {done ? <CheckCircle2 className="h-6 w-6 shrink-0 text-brand" aria-hidden /> : null}
              </div>
            </Tile>
          );
        })}
      </div>
    </div>
  );
}
