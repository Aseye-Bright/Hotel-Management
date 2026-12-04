export default function AuthFallback() {
  return (
    <div className="grid animate-pulse gap-4" aria-hidden="true">
      <div className="h-7 w-2/3 rounded-lg bg-muted" />
      <div className="h-4 w-full rounded-lg bg-muted" />
      <div className="h-12 w-full rounded-xl bg-muted" />
      <div className="h-12 w-full rounded-xl bg-muted" />
      <div className="h-12 w-full rounded-full bg-muted" />
    </div>
  );
}
