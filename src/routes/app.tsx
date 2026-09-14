import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { GuestNav } from "@/components/GuestNav";
import { useSession } from "@/hooks/useSession";
import { BigButton } from "@/components/ui-kit";

export const Route = createFileRoute("/app")({
  component: GuestLayout,
});

function GuestLayout() {
  const { user } = useSession();

  if (!user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-display text-2xl font-bold">Identifique-se para continuar</h1>
        <p className="text-muted-foreground">Escolha sua mesa e seu nome para entrar na festa.</p>
        <Link to="/entrar" className="w-full">
          <BigButton>Entrar</BigButton>
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="mx-auto max-w-3xl px-5 pt-6">
        <Outlet />
      </div>
      <GuestNav />
    </div>
  );
}
