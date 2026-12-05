// hm:dash-v1
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fmtDayFull } from "@/features/shared/lib/format";
import StatCard from "../components/StatCard";
import RoomGauge from "../components/RoomGauge";
import StayList from "../components/StayList";
import AttentionCard from "../components/AttentionCard";
import type { TodayResponse } from "../types";

export default function FrontDeskView({ today }: { today: TodayResponse }) {
  const arrivals = today.arrivals ?? [];
  const departures = today.departures ?? [];
  const rooms = today.rooms ?? {};
  const arrived = arrivals.filter((s) => s.status === "CHECKED_IN").length;
  const left = departures.filter((s) => s.status === "CHECKED_OUT").length;
  return (
    <>
      <ViewHead id="hm-h-dashboard" title="Dashboard" sub={`Front desk for ${fmtDayFull(today.date)}.`} />
      <div className="hm-grid hm-desk">
        <StatCard area="s1" hero title="In house" value={today.inHouse ?? 0} note="Guests staying right now" />
        <StatCard area="s2" title="Arrivals today" value={arrivals.length} note={`${arrived} checked in so far`} />
        <StatCard area="s3" title="Departures today" value={departures.length} note={`${left} checked out so far`} />
        <StatCard area="s4" title="Rooms available" value={rooms.available ?? 0} note={`of ${rooms.total ?? 0} rooms`} />

        <StayList area="ar" kind="arrivals" title="Arrivals today" items={arrivals} empty="No arrivals today." />
        <StayList area="dp" kind="departures" title="Departures today" items={departures} empty="No departures today." />
        <RoomGauge area="ga" board={rooms} />
        <AttentionCard area="at" wide attention={today.attention ?? {}} />
      </div>
    </>
  );
}
