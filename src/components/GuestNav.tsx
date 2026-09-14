import { Link } from "@tanstack/react-router";
import { Home, Trophy, Gamepad2, Camera, QrCode } from "lucide-react";

const items = [
  { to: "/app", label: "Início", icon: Home, exact: true },
  { to: "/app/ranking", label: "Ranking", icon: Trophy, exact: false },
  { to: "/app/brincadeiras", label: "Brincar", icon: Gamepad2, exact: false },
  { to: "/app/fotos", label: "Fotos", icon: Camera, exact: false },
  { to: "/app/qr", label: "Meu QR", icon: QrCode, exact: false },
] as const;

export function GuestNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur sm:mx-auto sm:max-w-3xl">
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="flex flex-col items-center gap-1 py-3 text-muted-foreground transition-colors data-[status=active]:bg-brand-soft data-[status=active]:text-brand"
              >
                <Icon className="h-5 w-5" aria-hidden />
                <span className="font-display text-[0.65rem] font-bold uppercase tracking-wide">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
