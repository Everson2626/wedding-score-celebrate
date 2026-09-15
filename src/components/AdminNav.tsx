import { Link } from "@tanstack/react-router";
import { BarChart3, Camera, CircleDollarSign, Gamepad2, History, LayoutDashboard, ListChecks, Settings2, Table2, Users } from "lucide-react";

const items = [
  { to: "/admin", label: "Painel", icon: LayoutDashboard, exact: true },
  { to: "/admin/ranking", label: "Ranking", icon: BarChart3 },
  { to: "/admin/quiz", label: "Quiz", icon: Gamepad2 },
  { to: "/admin/gravata", label: "Gravata", icon: CircleDollarSign },
  { to: "/admin/sapato", label: "Sapato", icon: CircleDollarSign },
  { to: "/admin/tarefas", label: "Tarefas", icon: ListChecks },
  { to: "/admin/usuarios", label: "Usuários", icon: Users },
  { to: "/admin/mesas", label: "Mesas", icon: Table2 },
  { to: "/admin/pontuacao", label: "Pontuação", icon: History },
  { to: "/admin/fotos", label: "Fotos", icon: Camera },
  { to: "/admin/regras", label: "Regras", icon: Settings2 },
] as const;

export function AdminNav() {
  return (
    <nav className="border-b border-border bg-foreground text-background lg:min-h-screen lg:border-b-0 lg:border-r">
      <div className="px-5 py-5">
        <p className="eyebrow text-background/60">Ana & Léo</p>
        <p className="font-display text-xl font-bold">Cerimonial</p>
      </div>
      <ul className="flex overflow-x-auto lg:block">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to} className="shrink-0">
              <Link
                to={item.to}
                activeOptions={{ exact: "exact" in item ? item.exact : false }}
                className="flex items-center gap-3 px-5 py-4 font-display text-sm font-bold uppercase text-background/70 data-[status=active]:bg-brand data-[status=active]:text-primary-foreground lg:px-6"
              >
                <Icon className="h-5 w-5" aria-hidden /> {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}