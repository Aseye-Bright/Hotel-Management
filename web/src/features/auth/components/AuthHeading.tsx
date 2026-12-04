export default function AuthHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6 grid gap-1.5">
      <h1 className="text-[26px] font-semibold tracking-[-0.035em] text-foreground">{title}</h1>
      {subtitle ? <p className="text-[14.5px] leading-6 text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
