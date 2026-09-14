import { createFileRoute, Link } from "@tanstack/react-router";
import { Gamepad2, ListChecks, Camera } from "lucide-react";
import { PageHeader } from "@/components/ui-kit";
import { mockQuizService, mockTasksService } from "@/services";
import { useAppState } from "@/store/appStore";

export const Route = createFileRoute("/app/brincadeiras")({
  head: () => ({
    meta: [
      { title: "Brincadeiras — Pontuação da Festa" },
      { name: "description", content: "Quiz Noivo ou Noiva, tarefas com QR Code e fotos que valem pontos." },
      { property: "og:title", content: "Brincadeiras — Pontuação da Festa" },
      { property: "og:description", content: "Escolha uma brincadeira e comece a somar pontos." },
    ],
  }),
  component: Brincadeiras,
});

function Brincadeiras() {
  useAppState();
  const quiz = mockQuizService.get();
  const tarefas = mockTasksService.listActive();

  const statusLabel =
    quiz.status === "idle" ? "Respostas abertas" : quiz.status === "running" ? "Em andamento" : "Encerrado";

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Participe" title="Brincadeiras" />

      <div className="space-y-3">
        <Link to="/app/quiz" className="metro-tile block p-5 hover:border-brand">
          <Gamepad2 className="h-7 w-7 text-brand" aria-hidden />
          <p className="mt-3 font-display text-xl font-bold">Quiz Noivo ou Noiva</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {quiz.questions.length} perguntas · {statusLabel}
          </p>
        </Link>

        <Link to="/app/tarefas" className="metro-tile block p-5 hover:border-brand">
          <ListChecks className="h-7 w-7 text-brand" aria-hidden />
          <p className="mt-3 font-display text-xl font-bold">Tarefas com QR Code</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {tarefas.length} tarefas ativas no salão
          </p>
        </Link>

        <Link to="/app/fotos" className="metro-tile block p-5 hover:border-brand">
          <Camera className="h-7 w-7 text-brand" aria-hidden />
          <p className="mt-3 font-display text-xl font-bold">Fotos da festa</p>
          <p className="mt-1 text-sm text-muted-foreground">+50 pontos a cada 10 minutos</p>
        </Link>
      </div>
    </div>
  );
}
