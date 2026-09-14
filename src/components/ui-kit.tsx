import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 pb-6">
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="truncate font-display text-2xl font-bold sm:text-3xl">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function Tile({
  children,
  className,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
} & HTMLAttributes<HTMLDivElement>) {
  const Comp = as;
  return (
    <Comp className={cn("metro-tile p-5", className)} {...rest}>
      {children}
    </Comp>
  );
}

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "brand" | "outline" | "ghost" | "danger";
};

export function BigButton({ variant = "brand", className, ...rest }: BigButtonProps) {
  return (
    <button
      {...rest}
      className={cn(
        "tap-lg inline-flex w-full items-center justify-center gap-2 px-5 font-display text-base font-bold uppercase tracking-wide transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        variant === "brand" && "bg-brand text-primary-foreground hover:bg-brand-strong",
        variant === "outline" && "border-2 border-brand bg-background text-brand hover:bg-brand-soft",
        variant === "ghost" && "border border-border bg-card text-foreground hover:bg-muted",
        variant === "danger" && "bg-destructive text-destructive-foreground",
        className,
      )}
    />
  );
}

export function StatTile({
  label,
  value,
  hint,
  tone = "plain",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  tone?: "plain" | "brand";
}) {
  return (
    <div
      className={cn(
        "p-5",
        tone === "brand" ? "bg-brand text-primary-foreground" : "metro-tile",
      )}
    >
      <p
        className={cn(
          "eyebrow",
          tone === "brand" && "text-primary-foreground/80",
        )}
      >
        {label}
      </p>
      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">{value}</p>
      {hint ? (
        <p className={cn("mt-1 text-sm", tone === "brand" ? "text-primary-foreground/80" : "text-muted-foreground")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="metro-tile p-8 text-center">
      <p className="font-display text-lg font-bold">{title}</p>
      {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function Chip({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={cn(
        "px-3 py-1 font-display text-xs font-bold uppercase tracking-wide",
        active ? "bg-brand text-primary-foreground" : "bg-muted text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

export function formatPoints(points: number) {
  return points.toLocaleString("pt-BR");
}
