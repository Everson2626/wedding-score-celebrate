import { tieRules, shoeRules } from "@/data/rules";
import type { PaymentRule } from "@/types";
import { mockScoreService } from "./mockScoreService";

export type PaymentKind = "tie" | "shoe";

function rulesFor(kind: PaymentKind): PaymentRule[] {
  return kind === "tie" ? tieRules : shoeRules;
}

export const mockPaymentService = {
  rules: rulesFor,
  label(kind: PaymentKind) {
    return kind === "tie" ? "Gravata do Noivo" : "Sapato da Noiva";
  },
  pointsFor(kind: PaymentKind, amount: number): number {
    const rule = rulesFor(kind).find((r) => amount >= r.min && (r.max === null || amount <= r.max));
    return rule?.points ?? 0;
  },
  register(kind: PaymentKind, userId: string, amount: number) {
    const points = this.pointsFor(kind, amount);
    mockScoreService.addScore({
      userId,
      activityId: kind,
      activityName: this.label(kind),
      points,
      type: kind,
    });
    return points;
  },
};

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
