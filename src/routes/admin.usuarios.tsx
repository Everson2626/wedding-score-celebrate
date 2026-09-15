import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { BigButton, PageHeader, formatPoints } from "@/components/ui-kit";
import { mockScoreService, mockTablesService, mockUsersService } from "@/services";
import { useAppState } from "@/store/appStore";

export const Route = createFileRoute("/admin/usuarios")({
  head: () => ({
    meta: [
      { title: "Usuários — Cerimonial Ana & Léo" },
      { name: "description", content: "Cadastre convidados e vincule cada pessoa a uma mesa." },
      { property: "og:title", content: "Usuários — Cerimonial Ana & Léo" },
      { property: "og:description", content: "Cadastro de convidados e vínculos com mesas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

type UserForm = { name: string; phone: string; tableId: string };
const emptyForm: UserForm = { name: "", phone: "", tableId: "" };

function Page() {
  const state = useAppState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<UserForm>(emptyForm);
  const [error, setError] = useState("");
  const tables = [...state.tables].sort((a, b) => a.number - b.number);

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  function startEdit(id: string) {
    const user = mockUsersService.getById(id);
    if (!user || user.role !== "guest") return;
    setEditingId(id);
    setForm({ name: user.name, phone: user.phone, tableId: user.tableId ?? "" });
    setError("");
    setFormOpen(true);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 2) return setError("Informe o nome do convidado.");
    if (digits.length < 10 || digits.length > 11) return setError("Informe um telefone válido com DDD.");
    if (!mockTablesService.getById(form.tableId)) return setError("Selecione uma mesa.");

    const payload = { name: form.name, phone: digits, tableId: form.tableId };
    if (editingId) {
      mockUsersService.updateGuest(editingId, payload);
      toast.success("Convidado atualizado");
    } else {
      mockUsersService.createGuest(payload);
      toast.success("Convidado cadastrado");
    }
    closeForm();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Cadastros locais"
        title="Usuários"
        action={
          <BigButton
            className="w-auto px-4"
            onClick={() => {
              closeForm();
              setFormOpen(true);
            }}
          >
            <Plus className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Novo usuário</span>
            <span className="sm:hidden">Novo</span>
          </BigButton>
        }
      />

      {formOpen ? (
        <form onSubmit={save} className="mb-6 border-2 border-brand bg-card p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold">{editingId ? "Editar convidado" : "Novo convidado"}</h2>
            <BigButton type="button" variant="ghost" className="h-11 w-11 p-0" onClick={closeForm} aria-label="Fechar formulário">
              <X className="h-5 w-5" aria-hidden />
            </BigButton>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="grid gap-2 font-bold">
              Nome
              <input className="min-h-12 border border-border bg-background px-3 font-normal" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} autoComplete="name" />
            </label>
            <label className="grid gap-2 font-bold">
              Telefone com DDD
              <input className="min-h-12 border border-border bg-background px-3 font-normal" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" />
            </label>
            <label className="grid gap-2 font-bold">
              Mesa
              <select className="min-h-12 border border-border bg-background px-3 font-normal" value={form.tableId} onChange={(event) => setForm({ ...form, tableId: event.target.value })}>
                <option value="">Selecione uma mesa</option>
                {tables.map((table) => <option key={table.id} value={table.id}>{table.name}</option>)}
              </select>
            </label>
          </div>
          {error ? <p role="alert" className="mt-3 font-bold text-destructive">{error}</p> : null}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <BigButton type="button" variant="ghost" className="sm:w-auto" onClick={closeForm}>Cancelar</BigButton>
            <BigButton type="submit" className="sm:w-auto">{editingId ? "Salvar alterações" : "Cadastrar convidado"}</BigButton>
          </div>
        </form>
      ) : null}

      <div className="grid gap-3 xl:grid-cols-2">
        {state.users.map((user) => (
          <article key={user.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border border-border p-4">
            <div className="min-w-0">
              <b className="block truncate font-display text-lg">{user.name}</b>
              <p className="text-sm text-muted-foreground">{user.role === "admin" ? "Administrador" : mockTablesService.getById(user.tableId)?.name ?? "Sem mesa"}</p>
              <p className="text-sm">{mockUsersService.maskPhone(user.phone)}</p>
              <strong className="mt-2 block text-brand">{formatPoints(mockScoreService.getUserScore(user.id))} pontos</strong>
              {user.role === "guest" ? (
                <BigButton type="button" variant="ghost" className="mt-3 w-auto px-3 text-sm" onClick={() => startEdit(user.id)}>
                  <Pencil className="h-4 w-4" aria-hidden /> Editar
                </BigButton>
              ) : null}
            </div>
            <div className="bg-background p-2"><QRCodeSVG value={user.qrCode} size={64} /></div>
          </article>
        ))}
      </div>
    </div>
  );
}