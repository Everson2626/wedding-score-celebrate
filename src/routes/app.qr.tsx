import { createFileRoute } from "@tanstack/react-router";
import { QRCodeSVG } from "qrcode.react";
import { PageHeader, formatPoints } from "@/components/ui-kit";
import { useSession } from "@/hooks/useSession";

export const Route = createFileRoute("/app/qr")({
  head: () => ({
    meta: [
      { title: "Meu QR Code — Pontuação da Festa" },
      { name: "description", content: "Mostre seu QR Code para a equipe registrar seus pontos na festa." },
      { property: "og:title", content: "Meu QR Code — Pontuação da Festa" },
      { property: "og:description", content: "Seu código pessoal para gravata, sapato e tarefas." },
    ],
  }),
  component: MeuQr,
});

function MeuQr() {
  const { user, table, points } = useSession();
  if (!user) return null;

  return (
    <div className="animate-rise-in">
      <PageHeader eyebrow="Identificação" title="Meu QR Code" />

      <div className="metro-tile p-6 text-center">
        <p className="font-display text-2xl font-bold">{user.name}</p>
        <p className="mt-1 text-muted-foreground">{table?.name ?? "Sem mesa"}</p>

        <div className="mx-auto mt-6 w-fit border-2 border-brand bg-white p-4">
          <QRCodeSVG value={user.qrCode} size={220} level="M" />
        </div>

        <p className="mt-4 font-mono text-sm text-muted-foreground">{user.qrCode}</p>

        <div className="mt-6 bg-brand p-5 text-primary-foreground">
          <p className="eyebrow text-primary-foreground/80">Minha pontuação</p>
          <p className="font-display text-4xl font-extrabold tabular-nums">{formatPoints(points)}</p>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Mostre este código para a equipe da festa na gravata, no sapato e nas tarefas.
        </p>
      </div>
    </div>
  );
}
