import { Star } from "lucide-react";

export function StarRating({
  rating = 5,
  size = 12,
  showValue = false,
  count,
}: {
  rating?: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={
            i <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-transparent text-[#d2d5d0]"
          }
        />
      ))}
      {showValue && (
        <span className="ml-1 text-[13px] text-[var(--muted)]">
          {rating.toFixed(1)}
          {count !== undefined ? ` (${count})` : ""}
        </span>
      )}
    </div>
  );
}
