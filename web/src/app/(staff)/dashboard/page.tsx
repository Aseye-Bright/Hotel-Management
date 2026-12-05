// hm:shell-v1
import type { Metadata } from "next";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default function DashboardPage() {
  return (
    <>
      <ViewHead id="hm-h-dashboard" title="Dashboard" sub="Today at the front desk and how the hotel is doing." />
      <Card label="Placeholder">
        <CardTitle>Widgets land next</CardTitle>
        <p className="mt-2 text-muted-foreground">The shell is in place. The dashboard cards arrive in the next step.</p>
      </Card>
    </>
  );
}
