import { useState } from "react";
import { ScanLine } from "lucide-react";
import { toast } from "sonner";
import { QrScannerMock } from "@/components/QrScannerMock";
import { BigButton, Tile, formatPoints } from "@/components/ui-kit";
import { showPointsBurst } from "@/components/PointsBurst";
import { formatBRL, mockPaymentService, mockTablesService, mockUsersService } from "@/services";
import type { PaymentKind } from "@/services/mockPaymentService";
import type { User } from "@/types";

export function AdminPayment({ kind }: { kind: PaymentKind }) {
  const [scanning, setScanning] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [amount, setAmount] = useState("");
  const guests = mockUsersService.listGuests();
  const value = Number(amount.replace(",", "."));
  const points = Number.isFinite(value) ? mockPaymentService.pointsFor(kind, value) : 0;
  const options = guests.map((g) => ({ code: g.qrCode, label: g.name, hint: mockTablesService.getById(g.tableId)?.name ?? "Sem mesa" }));

  function scan(code: string) {
    const found = mockUsersService.getByQrCode(code);
    if (!found || found.role !== "guest") {
      toast.error("Convidado não encontrado");
      return;
    }
    setUser(found); setScanning(false);
  }
  function confirm() {
    if (!user || value < 0 || !Number.isFinite(value)) return;
    const awarded = mockPaymentService.register(kind, user.id, value);
    showPointsBurst(awarded, mockPaymentService.label(kind));
    toast.success("Pontuação registrada");
    setUser(null); setAmount("");
  }

  return (
    <div className="space-y-4">
      {!user && !scanning ? <BigButton onClick={() => setScanning(true)}><ScanLine className="h-5 w-5" /> Escanear QR Code</BigButton> : null}
      {scanning ? <QrScannerMock options={options} onScan={scan} title="Identificar convidado" /> : null}
      {user ? (
        <Tile>
          <p className="eyebrow">Convidado</p><h2 className="font-display text-xl font-bold">{user.name}</h2>
          <p className="text-muted-foreground">{mockTablesService.getById(user.tableId)?.name}</p>
          <label className="mt-5 block font-semibold" htmlFor="payment-value">Valor pago</label>
          <input id="payment-value" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9,.]/g, ""))} placeholder="0,00" className="mt-2 w-full border-2 border-input bg-background px-4 py-4 text-2xl outline-none focus:border-brand" />
          <div className="mt-4 bg-brand-soft p-4"><p className="text-sm">{formatBRL(value || 0)}</p><p className="font-display text-3xl font-extrabold text-brand">+{formatPoints(points)} pontos</p></div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2"><BigButton disabled={!amount} onClick={confirm}>Confirmar</BigButton><BigButton variant="ghost" onClick={() => { setUser(null); setAmount(""); }}>Cancelar</BigButton></div>
        </Tile>
      ) : null}
      <div><h2 className="font-display text-lg font-bold">Faixas de pontuação</h2><ul className="mt-2 space-y-2">{mockPaymentService.rules(kind).map((r) => <li key={r.id} className="flex justify-between border border-border p-3"><span>{formatBRL(r.min)}{r.max === null ? "+" : ` até ${formatBRL(r.max)}`}</span><strong>{formatPoints(r.points)} pts</strong></li>)}</ul></div>
    </div>
  );
}