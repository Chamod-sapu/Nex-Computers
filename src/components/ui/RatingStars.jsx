const filled = "font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;";

export default function RatingStars({ rating = 0, maxStars = 5, showValue = true, size = "sm" }) {
  const sizes = { sm: "text-xs", md: "text-sm", lg: "text-base" };
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }).map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined ${sizes[size]} text-tertiary`}
          style={{ fontVariationSettings: i < Math.round(rating) ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      ))}
      {showValue && (
        <span className="text-xs font-bold text-on-surface ml-1">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
