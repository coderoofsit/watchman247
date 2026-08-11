import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  neutral: "bg-muted text-muted-foreground border-border",
  blue: "bg-primary-soft text-primary border-primary/20",
  gold: "bg-gold-soft text-gold-deep border-gold/30",
  green: "bg-[color-mix(in_oklab,var(--success)_12%,white)] text-[var(--success)] border-[color-mix(in_oklab,var(--success)_30%,white)]",
  amber: "bg-[color-mix(in_oklab,var(--warning)_14%,white)] text-[color-mix(in_oklab,var(--warning)_75%,black)] border-[color-mix(in_oklab,var(--warning)_35%,white)]",
  red: "bg-[color-mix(in_oklab,var(--destructive)_10%,white)] text-destructive border-[color-mix(in_oklab,var(--destructive)_25%,white)]",
  dark: "bg-ink text-background border-ink",
};

const statusTone: Record<string, keyof typeof tones> = {
  Available: "green",
  Verified: "green",
  Paid: "green",
  Resolved: "green",
  Approved: "green",
  Processed: "green",
  Completed: "green",
  Active: "blue",
  Accepted: "blue",
  Upcoming: "blue",
  New: "blue",
  "On Assignment": "amber",
  Pending: "amber",
  "Under Review": "amber",
  Submitted: "amber",
  Required: "amber",
  Unavailable: "neutral",
  Cancelled: "neutral",
  Rejected: "red",
  Failed: "red",
  Refunded: "gold",
};

export function StatusBadge({
  status,
  tone,
  className,
}: {
  status: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const t = tone ?? statusTone[status] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold",
        tones[t],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
