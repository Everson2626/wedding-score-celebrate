import { useState } from "react";
import { QrCode, ScanLine } from "lucide-react";
import { BigButton } from "@/components/ui-kit";

export interface ScanOption {
  code: string;
  label: string;
  hint?: string;
}

/**
 * Visual QR scanner simulation. In the real app this would be replaced by a
 * camera-based reader; here we expose a list of mocked codes.
 */
export function QrScannerMock({
  options,
  onScan,
  title = "Escaneie o QR Code",
  description = "Aponte a câmera para o código. Nesta demonstração, escolha um código da lista.",
}: {
  options: ScanOption[];
  onScan: (code: string) => void;
  title?: string;
  description?: string;
}) {
  const [manual, setManual] = useState("");

  return (
    <div className="space-y-5">
      <div className="relative aspect-square w-full overflow-hidden border-2 border-brand bg-muted">
        <div className="absolute inset-0 grid place-items-center text-muted-foreground">
          <QrCode className="h-20 w-20" aria-hidden />
        </div>
        <div className="animate-scan-sweep absolute inset-x-0 h-0.5 bg-brand" />
        <div className="absolute left-4 top-4 h-8 w-8 border-l-4 border-t-4 border-brand" />
        <div className="absolute right-4 top-4 h-8 w-8 border-r-4 border-t-4 border-brand" />
        <div className="absolute bottom-4 left-4 h-8 w-8 border-b-4 border-l-4 border-brand" />
        <div className="absolute bottom-4 right-4 h-8 w-8 border-b-4 border-r-4 border-brand" />
      </div>

      <div>
        <h2 className="font-display text-lg font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="flex gap-2">
        <input
          value={manual}
          onChange={(e) => setManual(e.target.value)}
          placeholder="Digite o código"
          aria-label="Código manual"
          className="min-w-0 flex-1 border-2 border-input bg-background px-3 py-3 outline-none focus:border-brand"
        />
        <BigButton className="w-auto px-6" onClick={() => onScan(manual)} disabled={!manual.trim()}>
          <ScanLine className="h-5 w-5" aria-hidden /> Ler
        </BigButton>
      </div>

      <ul className="space-y-2">
        {options.map((o) => (
          <li key={o.code}>
            <button
              onClick={() => onScan(o.code)}
              className="metro-tile flex w-full items-center justify-between gap-3 p-4 text-left hover:border-brand"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold">{o.label}</span>
                <span className="block truncate text-xs text-muted-foreground">{o.hint ?? o.code}</span>
              </span>
              <QrCode className="h-5 w-5 shrink-0 text-brand" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
