import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  value,
  size = 14,
  showValue = true,
  reviews,
  className,
}: {
  value: number;
  size?: number;
  showValue?: boolean;
  reviews?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={cn(
              i <= Math.round(value) ? "fill-gold text-gold" : "fill-muted text-muted",
            )}
          />
        ))}
      </span>
      {showValue && (
        <span className="text-xs font-semibold text-foreground">
          {value.toFixed(1)}
          {reviews !== undefined && (
            <span className="ml-1 font-normal text-muted-foreground">({reviews})</span>
          )}
        </span>
      )}
      <span className="sr-only">{value} out of 5</span>
    </span>
  );
}
