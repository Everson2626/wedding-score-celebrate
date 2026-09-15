import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { BigButton } from "@/components/ui-kit";
import { useSession } from "@/hooks/useSession";
import { mockUsersService } from "@/services";

export const Route = createFileRoute("/admin")({ component: AdminLayout });

function AdminLayout() {
  const { user, isAdmin } = useSession();
  if (!user || !isAdmin) return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6 text-center"><h1 className="font-display text-2xl font-bold">Área do cerimonial</h1><p className="text-muted-foreground">Entre como administrador para acessar os controles da festa.</p><Link to="/"><BigButton>Voltar ao início</BigButton></Link></main>;
  return <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]"><AdminNav /><main className="min-w-0 p-5 lg:p-8"><header className="mb-6 flex items-center justify-between gap-4"><div><p className="eyebrow">Administrador</p><p className="font-display font-bold">{user.name}</p></div><Link to="/" onClick={() => mockUsersService.signOut()} className="inline-flex items-center gap-2 text-sm font-bold text-brand"><LogOut className="h-4 w-4" /> Sair</Link></header><Outlet /></main></div>;
}