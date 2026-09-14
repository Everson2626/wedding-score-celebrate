import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Lock, Check } from "lucide-react";
import { PageHeader, BigButton, Chip } from "@/components/ui-kit";
import { mockQuizService } from "@/services";
import { useSession } from "@/hooks/useSession";
import { useAppState } from "@/store/appStore";
import type { QuizOption } from "@/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz Noivo ou Noiva — Pontuação da Festa" },
      { name: "description", content: "Responda o quiz Noivo ou Noiva antes do cerimonial iniciar a brincadeira." },
      { property: "og:title", content: "Quiz Noivo ou Noiva" },
      { property: "og:description", content: "Acerte as respostas do casal e ganhe pontos na festa." },
    ],
  }),
  component: QuizGuest,
});

const opcoes: Array<{ value: QuizOption; label: string }> = [
  { value: "noiva", label: "Noiva" },
  { value: "noivo", label: "Noivo" },
  { value: "impasse", label: "Impasse" },
];

function QuizGuest() {
  useAppState();
  const { user } = useSession();
  const [index, setIndex] = useState(0);
  const questions = mockQuizService.questions();
  const locked = mockQuizService.isLocked();
  const question = questions[index];

  if (!user || !question) return null;

  const answer = mockQuizService.answerOf(user.id, question.id);
  const respondidas = mockQuizService.answersOf(user.id).length;

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Brincadeira" title="Noivo ou Noiva" />

      <div className="flex items-center justify-between">
        <Chip active={!locked}>{locked ? "Respostas bloqueadas" : "Respostas abertas"}</Chip>
        <span className="text-sm text-muted-foreground">
          {respondidas}/{questions.length} respondidas
        </span>
      </div>

      {locked ? (
        <div className="mt-4 flex items-center gap-3 border border-border bg-muted p-4 text-sm">
          <Lock className="h-5 w-5 shrink-0 text-brand" aria-hidden />
          <p>A brincadeira já começou — suas respostas foram travadas. Boa sorte!</p>
        </div>
      ) : null}

      <section className="mt-6 metro-tile p-6">
        <p className="eyebrow">Pergunta {question.order} de {questions.length}</p>
        <h2 className="mt-2 font-display text-2xl font-bold leading-snug">{question.question}</h2>
        <p className="mt-2 text-sm text-muted-foreground">Vale {question.points} pontos</p>

        <div className="mt-6 space-y-3">
          {opcoes.map((o) => {
            const selected = answer === o.value;
            const correta = question.correctAnswer === o.value;
            return (
              <button
                key={o.value}
                disabled={locked}
                onClick={() => mockQuizService.setAnswer(user.id, question.id, o.value)}
                className={cn(
                  "tap-lg flex w-full items-center justify-between border-2 px-5 font-display text-lg font-bold uppercase tracking-wide transition-colors disabled:opacity-60",
                  selected ? "border-brand bg-brand text-primary-foreground" : "border-border bg-card",
                  correta && "border-gold",
                )}
              >
                {o.label}
                {selected ? <Check className="h-5 w-5" aria-hidden /> : null}
              </button>
            );
          })}
        </div>

        {question.correctAnswer ? (
          <p className="mt-4 text-sm font-semibold text-brand">
            Resposta oficial: {opcoes.find((o) => o.value === question.correctAnswer)?.label}
          </p>
        ) : null}
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <BigButton variant="ghost" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          Anterior
        </BigButton>
        <BigButton
          variant="outline"
          disabled={index >= questions.length - 1}
          onClick={() => setIndex((i) => i + 1)}
        >
          Próxima
        </BigButton>
      </div>
    </div>
  );
}
