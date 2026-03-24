export function Skeleton({ className = '', width, height }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width: width || '100%', height: height || '1rem' }}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="card p-4 space-y-3">
      <Skeleton height="1.2rem" width="60%" />
      <Skeleton height="2rem" width="40%" />
      <Skeleton height="0.8rem" width="80%" />
      <Skeleton height="0.8rem" width="70%" />
    </div>
  );
}
