/** Placeholder shown while a page's data loads. Every route wraps its view in <Suspense fallback={<PageSkeleton />}>. */
export default function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-4">
      <span className="sr-only">Loading...</span>
      <div className="h-10 w-56 animate-pulse rounded-xl bg-muted" />
      <div className="h-28 animate-pulse rounded-[22px] bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-[22px] bg-muted" />
        ))}
      </div>
    </div>
  );
}