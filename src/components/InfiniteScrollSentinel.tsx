import { useEffect, useRef } from "react";
import MovieSkeleton from "./MovieSkeleton";

type InfiniteScrollSentinelProps = {
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  error: string | null;
};

export default function InfiniteScrollSentinel({
  hasMore,
  loadingMore,
  onLoadMore,
  error,
}: InfiniteScrollSentinelProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || error) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      {
        root: null,
        rootMargin: "250px",
        threshold: 0,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, error]);

  if (error) return null;

  return (
    <div className="mt-8">
      {loadingMore && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <MovieSkeleton key={`more-${i}`} />
          ))}
        </div>
      )}

      <div ref={sentinelRef} className="h-8 w-full" aria-hidden="true" />

      {!hasMore && (
        <p className="py-6 text-center text-xs text-slate-500">
          You have reached the end of the list.
        </p>
      )}
    </div>
  );
}
