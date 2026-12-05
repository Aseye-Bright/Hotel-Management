// hm:dash-v1
const AREAS = ["s1", "s2", "s3", "s4", "an", "ga", "at", "ar", "dp", "rt", "mo"];

export default function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard">
      <div className="mb-6 px-1 sm:px-0">
        <div className="h-10 w-52 animate-pulse rounded-full bg-card" />
        <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded-full bg-card" />
      </div>
      <div className="hm-grid hm-admin">
        {AREAS.map((a) => (
          <div key={a} style={{ gridArea: a }} className="min-h-[150px] animate-pulse rounded-[20px] bg-card shadow-[var(--fy-shadow)]" />
        ))}
      </div>
    </div>
  );
}
