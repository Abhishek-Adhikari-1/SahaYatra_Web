import type { LucideIcon } from "lucide-react";

export type Metric = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

export function DashboardCards({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, note, icon: Icon }) => (
        <article
          key={label}
          className="rounded-xl border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{label}</p>
            <Icon className="size-4 text-muted-foreground" aria-hidden />
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        </article>
      ))}
    </div>
  );
}
