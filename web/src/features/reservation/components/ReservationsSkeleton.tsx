export default function ReservationsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading reservations" className="animate-pulse">
      <div className="mb-6 h-10 w-56 rounded-full bg-card" />
      <div className="mb-4 h-9 w-full max-w-[520px] rounded-full bg-card" />
      <div className="grid gap-3 rounded-[20px] bg-card p-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-14 rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}