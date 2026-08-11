import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "light",
  showWordmark = true,
}: {
  className?: string;
  variant?: "light" | "dark";
  showWordmark?: boolean;
}) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)} aria-label="Watchman247 home">
      <img
        src={logo.url}
        alt="Watchman247 logo"
        width={48}
        height={48}
        className="h-10 w-10 object-contain sm:h-11 sm:w-11"
      />
      {showWordmark && (
        <span className="leading-tight">
          <span
            className={cn(
              "block font-display text-[1.05rem] font-extrabold tracking-tight",
              variant === "dark" ? "text-background" : "text-ink",
            )}
          >
            WATCHMAN<span className="text-gold">247</span>
          </span>
          <span
            className={cn(
              "hidden text-[0.65rem] font-medium tracking-wide sm:block",
              variant === "dark" ? "text-background/60" : "text-muted-foreground",
            )}
          >
            Your 21st Century Smart Security Guard
          </span>
        </span>
      )}
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={cn("object-contain", className)}
    />
  );
}
