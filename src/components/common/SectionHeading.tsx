import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto flex flex-col items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("mb-3 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="gold-rule" />
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.18em]",
              dark ? "text-background/70" : "text-muted-foreground",
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold sm:text-4xl",
          dark ? "text-background" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-background/70" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </div>
  );
}
