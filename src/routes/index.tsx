import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Heart, Users, ShieldCheck, RotateCcw } from "lucide-react";
import { BigButton } from "@/components/ui-kit";
import { mockUsersService } from "@/services";
import { resetDemo } from "@/store/appStore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pontuação da Festa — Emanuelly & Everson" },
      {
        name: "description",
        content:
          "Participe das brincadeiras do casamento, some pontos e acompanhe o ranking dos convidados e das mesas direto do celular.",
      },
      { property: "og:title", content: "Pontuação da Festa — Emanuelly & Everson" },
      {
        property: "og:description",
        content: "Brincadeiras, tarefas, fotos e ranking ao vivo durante a festa de casamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Entrada,
});

function Entrada() {
  const navigate = useNavigate();

  function entrarComoAdmin() {
    const admin = mockUsersService.listAdmins()[0];
    if (!admin) return;
    mockUsersService.signIn(admin.id);
    navigate({ to: "/admin" });
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-between px-6 py-10">
      <div>
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center bg-brand text-primary-foreground">
            <Heart className="h-6 w-6" aria-hidden />
          </div>
          <p className="eyebrow">19 de setembro</p>
        </div>

        <h1 className="mt-8 font-display text-4xl font-extrabold leading-tight">
          Emanuelly&nbsp;<span className="text-brand">&</span> Everson
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Brincadeiras, tarefas e ranking ao vivo. Some pontos pela sua mesa durante a festa.
        </p>

        <div className="mt-10 space-y-3">
          <Link to="/entrar" className="block">
            <BigButton>
              <Users className="h-5 w-5" aria-hidden />
              Entrar como convidado
            </BigButton>
          </Link>
          <BigButton variant="outline" onClick={entrarComoAdmin}>
            <ShieldCheck className="h-5 w-5" aria-hidden />
            Entrar como administrador
          </BigButton>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <p className="text-sm text-muted-foreground">
          Pontuações, rankings e fotos ficam salvos para acompanhar a festa em tempo real.
        </p>
        <button
          onClick={() => resetDemo()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Reiniciar dados da demonstração
        </button>
      </div>
    </main>
  );
}
