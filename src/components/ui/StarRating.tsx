interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
}

export default function StarRating({ rating, reviewCount, size = 14 }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));

  return (
    <div className="flex items-center gap-1" style={{ fontSize: size }}>
      <span className="text-gold" aria-hidden="true">
        {stars.map((filled, i) => (filled ? '★' : '☆')).join('')}
      </span>
      {reviewCount !== undefined && (
        <span className="text-white/40 text-xs">({reviewCount})</span>
      )}
      <span className="sr-only">{rating} out of 5 stars</span>
    </div>
  );
}
