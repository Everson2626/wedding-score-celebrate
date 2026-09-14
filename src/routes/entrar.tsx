import { useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { BigButton } from "@/components/ui-kit";
import { mockUsersService } from "@/services";
import { useAppState } from "@/store/appStore";

export const Route = createFileRoute("/entrar")({
  head: () => ({
    meta: [
      { title: "Entrar — Pontuação da Festa" },
      { name: "description", content: "Escolha sua mesa, seu nome e confirme sua identidade para participar." },
      { property: "og:title", content: "Entrar — Pontuação da Festa" },
      { property: "og:description", content: "Identifique-se para começar a somar pontos na festa." },
    ],
  }),
  component: Entrar,
});

function Entrar() {
  const state = useAppState();
  const navigate = useNavigate();
  const [tableId, setTableId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const guests = tableId ? state.users.filter((u) => u.role === "guest" && u.tableId === tableId) : [];
  const selected = state.users.find((u) => u.id === userId);
  const step = userId ? 3 : tableId ? 2 : 1;

  function confirmar() {
    if (!userId) return;
    if (mockUsersService.confirmIdentity(userId, code)) {
      mockUsersService.signIn(userId);
      navigate({ to: "/app" });
    } else {
      setError("Números não conferem. Tente novamente.");
    }
  }

  function voltar() {
    setError(null);
    if (userId) {
      setUserId(null);
      setCode("");
    } else if (tableId) {
      setTableId(null);
    } else {
      navigate({ to: "/" });
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-8">
      <div className="flex items-center justify-between">
        <button onClick={voltar} className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar
        </button>
        <p className="eyebrow">Passo {step} de 3</p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1">
        {[1, 2, 3].map((s) => (
          <div key={s} className={s <= step ? "h-1 bg-brand" : "h-1 bg-muted"} />
        ))}
      </div>

      {step === 1 && (
        <section className="mt-8 animate-rise-in">
          <h1 className="font-display text-2xl font-bold">Qual é a sua mesa?</h1>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {state.tables.map((table) => (
              <button
                key={table.id}
                onClick={() => setTableId(table.id)}
                className="metro-tile flex h-28 flex-col items-start justify-end p-4 text-left hover:border-brand"
              >
                <span className="font-display text-3xl font-extrabold text-brand">{table.number}</span>
                <span className="text-sm text-muted-foreground">{table.name}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="mt-8 animate-rise-in">
          <h1 className="font-display text-2xl font-bold">Quem é você?</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Convidados da {state.tables.find((t) => t.id === tableId)?.name}
          </p>
          <ul className="mt-6 space-y-2">
            {guests.map((guest) => (
              <li key={guest.id}>
                <button
                  onClick={() => setUserId(guest.id)}
                  className="metro-tile tap-lg flex w-full items-center justify-between px-4 text-left hover:border-brand"
                >
                  <span className="truncate font-semibold">{guest.name}</span>
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {mockUsersService.maskPhone(guest.phone)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {step === 3 && selected && (
        <section className="mt-8 animate-rise-in">
          <h1 className="font-display text-2xl font-bold">Olá, {selected.name.split(" ")[0]}!</h1>
          <p className="mt-2 text-muted-foreground">Digite os 4 últimos números do seu telefone</p>

          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={4}
            value={code}
            onChange={(e) => {
              setError(null);
              setCode(e.target.value.replace(/\D/g, "").slice(0, 4));
            }}
            placeholder="0000"
            aria-label="Quatro últimos números do telefone"
            className="mt-6 w-full border-2 border-input bg-background px-4 py-5 text-center font-display text-4xl font-extrabold tracking-[0.4em] outline-none focus:border-brand"
          />

          {error ? <p className="mt-3 text-sm font-semibold text-destructive">{error}</p> : null}

          <BigButton className="mt-6" disabled={code.length !== 4} onClick={confirmar}>
            <Check className="h-5 w-5" aria-hidden /> Confirmar e entrar
          </BigButton>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Telefone cadastrado: {mockUsersService.maskPhone(selected.phone)}
          </p>
        </section>
      )}

      <p className="mt-10 text-center text-xs text-muted-foreground">
        É do cerimonial? <Link to="/admin" className="font-semibold text-brand">Área administrativa</Link>
      </p>
    </main>
  );
}
