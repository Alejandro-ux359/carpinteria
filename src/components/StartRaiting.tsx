import { useMemo } from "react";

interface StarRatingProps {
  rating: number;
  reviews: number;
  onChange?: (newRating: number) => void;
}

const StarRating = ({ rating, onChange }: StarRatingProps) => {
  const clamped = Math.min(5, Math.max(0, rating));

  const stars = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const starIndex = i + 1;
      if (clamped >= starIndex) return "full";
      if (clamped >= starIndex - 0.5) return "half";
      return "empty";
    });
  }, [clamped]);

  const handleClick = (index: number) => {
    if (onChange) {
      onChange(index + 1);
    }
  };

  return (
    <div className="star-rating" aria-label={`${clamped} de 5 estrellas`}>
      <div className="star-rating__stars">
        {stars.map((type, i) => (
          <svg
            key={i}
            className={`star-rating__icon star-rating__icon--${type} ${onChange ? "star-rating__icon--clickable" : ""}`}
            viewBox="0 0 24 24"
            width="18"
            height="18"
            onClick={() => handleClick(i)}
          >
            {type === "half" ? (
              <>
                <defs>
                  <linearGradient id={`half-${i}-${clamped}`}>
                    <stop offset="50%" stopColor="var(--star-filled)" />
                    <stop offset="50%" stopColor="var(--star-empty)" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill={`url(#half-${i}-${clamped})`}
                />
              </>
            ) : (
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={
                  type === "full"
                    ? "var(--star-filled)"
                    : "var(--star-empty)"
                }
              />
            )}
          </svg>
        ))}
      </div>
      <span className="star-rating__score">{clamped.toFixed(1)}</span>
      {/* <span className="star-rating__reviews">({reviews} reseñas)</span> */}
    </div>
  );
};

export default StarRating;
