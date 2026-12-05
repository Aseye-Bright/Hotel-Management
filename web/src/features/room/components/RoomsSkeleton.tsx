export default function RoomsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading rooms" className="animate-pulse">
      <div className="mb-6 h-10 w-48 rounded-full bg-card" />
      <div className="mb-4 h-11 w-full max-w-[360px] rounded-full bg-card" />
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-[300px] rounded-[20px] bg-card" />
        ))}
      </div>
    </div>
  );
}