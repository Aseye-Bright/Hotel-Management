export default function GuestsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading guests" className="animate-pulse">
      <div className="mb-6 h-10 w-48 rounded-full bg-card" />
      <div className="mb-4 h-11 w-full max-w-[380px] rounded-full bg-card" />
      <div className="grid gap-3 rounded-[20px] bg-card p-5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-11 rounded-full bg-muted" />
        ))}
      </div>
    </div>
  );
}