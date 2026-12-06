// hm:dash-v1
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fmtDayFull, formatMoney } from "@/features/shared/lib/format";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import RoomGauge from "../components/RoomGauge";
import StayList from "../components/StayList";
import AttentionCard from "../components/AttentionCard";
import MoneyCard from "../components/MoneyCard";
import RoomTypeCard from "../components/RoomTypeCard";
import RangeControls from "../components/RangeControls";
import type { OverviewView } from "../lib/overview";
import type { RangeId } from "../lib/range";
import type { TodayResponse } from "../types";

export default function AdminDashboardView({
  today,
  overview: o,
  range,
  from,
  to,
}: {
  today: TodayResponse;
  overview: OverviewView;
  range: RangeId;
  from: string;
  to: string;
}) {
  return (
    <>
      <ViewHead id="hm-h-dashboard" title="Dashboard" spread sub={`How the hotel is performing. Today is ${fmtDayFull(today.date)}.`}>
        <RangeControls range={range} from={from} to={to} />
      </ViewHead>
      <div className="hm-grid hm-admin">
        <StatCard area="s1" hero title="Room revenue" format="money" value={o.revenue} trend={o.revenueChange} note="vs the previous period" />
        <StatCard area="s2" title="Occupancy" format="percent" value={o.occupancy} trend={o.occupancyChange} trendUnit=" pts" note={`${o.nightsSold} room-nights sold`} />
        <StatCard area="s3" title="Average daily rate" format="money" value={o.adr} trend={o.adrChange} note={`RevPAR ${formatMoney(o.revPar)}`} />
        <StatCard area="s4" title="Bookings" value={o.bookings} trend={o.bookingsChange} note={`${o.online} online, ${o.staff} by staff, ${o.cancelled} cancelled`} />

        <RevenueChart key={range} area="an" series={o.series} />
        <RoomGauge area="ga" board={today.rooms ?? {}} />
        <StayList area="ar" kind="arrivals" title="Arrivals today" items={today.arrivals ?? []} empty="No arrivals today." />
        <StayList area="dp" kind="departures" title="Departures today" items={today.departures ?? []} empty="No departures today." />
        <AttentionCard area="at" attention={today.attention ?? {}} />
        <RoomTypeCard area="rt" rows={o.types} />
        <MoneyCard area="mo" money={o.money} />
      </div>
    </>
  );
}
