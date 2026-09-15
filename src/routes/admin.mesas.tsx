import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, X } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { BigButton, PageHeader, formatPoints } from "@/components/ui-kit";
import { mockRankingService, mockTablesService } from "@/services";
import { useAppState } from "@/store/appStore";

export const Route = createFileRoute("/admin/mesas")({
  head: () => ({
    meta: [
      { title: "Mesas — Cerimonial Ana & Léo" },
      { name: "description", content: "Cadastre mesas e acompanhe convidados e médias." },
      { property: "og:title", content: "Mesas — Cerimonial Ana & Léo" },
      { property: "og:description", content: "Cadastro e desempenho das mesas da festa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const state = useAppState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const rankingById = new Map(mockRankingService.getTableRanking().map((entry) => [entry.tableId, entry]));

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setName("");
    setNumber("");
    setError("");
  }

  function startEdit(id: string) {
    const table = mockTablesService.getById(id);
    if (!table) return;
    setEditingId(id);
    setName(table.name);
    setNumber(String(table.number));
    setError("");
    setFormOpen(true);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedNumber = Number(number);
    if (name.trim().length < 2) return setError("Informe o nome da mesa.");
    if (!Number.isInteger(parsedNumber) || parsedNumber < 1) return setError("Informe um número de mesa válido.");
    if (mockTablesService.numberExists(parsedNumber, editingId ?? undefined)) return setError("Já existe uma mesa com esse número.");
    if (editingId) {
      mockTablesService.update(editingId, { name, number: parsedNumber });
      toast.success("Mesa atualizada");
    } else {
      mockTablesService.create({ name, number: parsedNumber });
      toast.success("Mesa cadastrada");
    }
    closeForm();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Cadastros locais"
        title="Mesas"
        action={
          <BigButton className="w-auto px-4" onClick={() => { closeForm(); setFormOpen(true); }}>
            <Plus className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Nova mesa</span><span className="sm:hidden">Nova</span>
          </BigButton>
        }
      />

      {formOpen ? (
        <form onSubmit={save} className="mb-6 border-2 border-brand bg-card p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold">{editingId ? "Editar mesa" : "Nova mesa"}</h2>
            <BigButton type="button" variant="ghost" className="h-11 w-11 p-0" onClick={closeForm} aria-label="Fechar formulário"><X className="h-5 w-5" aria-hidden /></BigButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
            <label className="grid gap-2 font-bold">Nome<input className="min-h-12 border border-border bg-background px-3 font-normal" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Mesa dos amigos" /></label>
            <label className="grid gap-2 font-bold">Número<input className="min-h-12 border border-border bg-background px-3 font-normal" value={number} onChange={(event) => setNumber(event.target.value)} type="number" min="1" inputMode="numeric" /></label>
          </div>
          {error ? <p role="alert" className="mt-3 font-bold text-destructive">{error}</p> : null}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <BigButton type="button" variant="ghost" className="sm:w-auto" onClick={closeForm}>Cancelar</BigButton>
            <BigButton type="submit" className="sm:w-auto">{editingId ? "Salvar alterações" : "Cadastrar mesa"}</BigButton>
          </div>
        </form>
      ) : null}

      <p className="mb-4 text-sm text-muted-foreground">A classificação usa a média de pontos por convidado.</p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[...state.tables].sort((a, b) => a.number - b.number).map((table) => {
          const ranking = rankingById.get(table.id);
          return (
            <article key={table.id} className="metro-tile p-5">
              <div className="flex items-start justify-between gap-3">
                <div><p className="eyebrow">Mesa {table.number}</p><h2 className="font-display text-xl font-bold">{table.name}</h2></div>
                <BigButton type="button" variant="ghost" className="h-11 w-11 p-0" onClick={() => startEdit(table.id)} aria-label={`Editar ${table.name}`}><Pencil className="h-4 w-4" aria-hidden /></BigButton>
              </div>
              <p className="mt-5 font-display text-3xl font-extrabold tabular-nums">{formatPoints(ranking?.average ?? 0)}</p>
              <p className="text-sm text-muted-foreground">média de pontos</p>
              <p className="mt-3 text-sm font-bold">{mockTablesService.guestCount(table.id)} convidados · {formatPoints(ranking?.total ?? 0)} pontos no total</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}