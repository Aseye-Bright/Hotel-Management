import Link from "next/link";
import { ArrowRight, CalendarCheck, KeyRound, Search } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { siteConfig } from "@/features/shared/lib/site";
import { fetchPublicRooms } from "../api/queries";
import PublicRoomCard from "../components/PublicRoomCard";
import StaySearch from "../components/StaySearch";
import { FEATURED_COUNT, ROOMS_PATH } from "../lib/constants";

const STEPS = [
  { icon: Search, title: "Find a room", text: "Pick your dates and number of guests and see exactly what is free." },
  { icon: CalendarCheck, title: "Reserve it", text: "Sign in or create an account and confirm your booking in a minute." },
  { icon: KeyRound, title: "Arrive and relax", text: "Settle your invoice from your account, and the front desk takes it from there." },
];

export default async function HomeView() {
  const featured = await fetchPublicRooms({ page: 1 }, FEATURED_COUNT);
  const rooms = featured.ok ? (featured.data.content ?? []) : [];

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <section className="fy-hero relative overflow-hidden rounded-[26px] p-6 sm:rounded-[32px] sm:p-10 lg:p-14">
        <div className="relative z-[1] max-w-2xl">
          <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-[12.5px] font-semibold">Book direct</p>
          <h1 className="mt-4 text-[clamp(30px,5vw,48px)] font-semibold leading-[1.05] tracking-[-0.035em]">Find your room at {siteConfig.name}</h1>
          <p className="mt-3 max-w-xl text-[15.5px] opacity-85">{siteConfig.description}</p>
        </div>
        <div className="relative z-[1] mt-8">
          <StaySearch values={{}} cta="Check availability" />
        </div>
      </section>

      {rooms.length > 0 ? (
        <section aria-labelledby="pub-h-featured">
          <div className="mb-4 flex items-end justify-between gap-3 px-1">
            <h2 id="pub-h-featured" className="text-[22px] font-semibold tracking-[-0.025em]">
              Featured rooms
            </h2>
            <Link href={ROOMS_PATH} className="fy-focus inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-[var(--fy-text)] hover:underline">
              See all rooms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((r) => (
              <li key={r.id} className="contents">
                <PublicRoomCard room={r} stay={{}} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="pub-h-how">
        <h2 id="pub-h-how" className="mb-4 px-1 text-[22px] font-semibold tracking-[-0.025em]">
          How it works
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="contents">
              <Card className="flex flex-col gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--fy-soft)] text-[var(--fy-text)]">
                  <s.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="text-[16px] font-semibold tracking-[-0.015em]">
                  {i + 1}. {s.title}
                </h3>
                <p className="text-[14px] text-muted-foreground">{s.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}