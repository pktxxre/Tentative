interface StarDisplayProps {
  rating: number;
}

export default function StarDisplay({ rating }: StarDisplayProps) {
  const filled = Math.round(rating);
  return (
    <span className="text-yellow-400 text-sm">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i}>{i < filled ? '★' : '☆'}</span>
      ))}
    </span>
  );
}
