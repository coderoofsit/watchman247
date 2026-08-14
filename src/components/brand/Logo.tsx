import { Link } from "@tanstack/react-router";
import logoSrc from "@/assets/watchman247_logo_no_background.png";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "light",
  showWordmark = true,
  compact = false,
}: {
  className?: string;
  variant?: "light" | "dark";
  showWordmark?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="Watchman247 home"
    >
      <img
        src={logoSrc}
        alt="Watchman247 logo"
        width={64}
        height={64}
        className={cn(
          "shrink-0 object-contain",
          compact ? "h-11 w-11 sm:h-12 sm:w-12" : "h-12 w-12 sm:h-14 sm:w-14",
        )}
      />
      {showWordmark && (
        <span className="flex min-w-0 flex-col justify-center">
          <span
            className={cn(
              "font-display font-extrabold tracking-tight",
              compact ? "text-[1.05rem] leading-none sm:text-lg" : "text-lg leading-none sm:text-xl",
              variant === "dark" ? "text-background" : "text-ink",
            )}
          >
            WATCHMAN<span className="text-gold">247</span>
          </span>
          {!compact && (
            <span
              className={cn(
                "mt-1.5 text-[0.625rem] font-medium leading-snug tracking-[0.02em]",
                variant === "dark" ? "text-background/60" : "text-muted-foreground",
              )}
            >
              Your 21st Century Smart Security Guard
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logoSrc}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={cn("object-contain", className)}
    />
  );
}
