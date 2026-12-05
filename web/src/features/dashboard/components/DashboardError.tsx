// hm:dash-v1
import Card, { CardTitle } from "@/features/shared/components/ui/Card";

export default function DashboardError({ status, message }: { status: number; message: string }) {
  const denied = status === 403;
  return (
    <Card label="Dashboard unavailable">
      <CardTitle>{denied ? "You don't have access to this" : "The dashboard didn't load"}</CardTitle>
      <p className="mt-2 text-muted-foreground">{denied ? "Your role can't open this part of the dashboard. Ask an administrator if you need it." : message}</p>
      {denied ? null : <p className="mt-1 text-[13px] text-[var(--fy-faint)]">Refresh the page to try again.</p>}
    </Card>
  );
}
