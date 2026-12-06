import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getUser } from "@/features/auth/lib/user";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import { DetailRow, LoadError } from "@/features/shared/components/ui/ListStates";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { formatMoney } from "@/features/shared/lib/format";
import { UUID } from "@/features/shared/lib/search";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchRoom, fetchRoomImages } from "../api/detail";
import RoomEditButton from "../components/RoomEditButton";
import RoomGallery from "../components/RoomGallery";
import { ROOMS_PATH, STATUS_LABEL, STATUS_TONE, TYPE_LABEL } from "../lib/constants";
import type { RoomStatus } from "../types";

export default async function RoomDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const user = await getUser();
  const canManage = user?.role === "ADMIN";
  const [roomRes, imgRes] = await Promise.all([fetchRoom(id), fetchRoomImages(id)]);
  if (!roomRes.ok) return <LoadError message={roomRes.message} href={ROOMS_PATH} back="Back to rooms" />;

  const room = roomRes.data;
  const images = imgRes.ok ? imgRes.data : [];
  const status: RoomStatus = room.status ?? "AVAILABLE";
  const cap = room.capacity ?? 0;
  const label = `Room ${room.roomNumber ?? ""}`.trim();

  return (
    <>
      <Link href={ROOMS_PATH} className="fy-focus mb-3 inline-flex h-9 items-center gap-1 rounded-full pr-3 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        All rooms
      </Link>
      <ViewHead id="hm-h-room" title={label} sub={`${room.type ? TYPE_LABEL[room.type] : "Room"}, up to ${cap} ${cap === 1 ? "guest" : "guests"}.`}>
        {canManage ? <RoomEditButton room={room} /> : null}
      </ViewHead>

      <div className="grid gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        <Card label="Photos" className="!p-1.5 sm:!p-5">
          {!imgRes.ok ? <div className="mb-3"><FormAlert tone="error">{imgRes.message}</FormAlert></div> : null}
          <RoomGallery images={images} label={label} />
          {images.length === 0 && canManage ? <p className="mt-3 text-[13px] text-muted-foreground">Use Edit room to add photos.</p> : null}
        </Card>

        <Card label="Room details">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Details</CardTitle>
            <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${STATUS_TONE[status]}`}>{STATUS_LABEL[status]}</span>
          </div>
          <dl className="mt-4 divide-y divide-border">
            <DetailRow label="Type">{room.type ? TYPE_LABEL[room.type] : "Not set"}</DetailRow>
            <DetailRow label="Price per night">{formatMoney(room.pricePerNight)}</DetailRow>
            <DetailRow label="Capacity">
              {cap} {cap === 1 ? "guest" : "guests"}
            </DetailRow>
            {room.updatedAt ? <DetailRow label="Last updated">{fmtDateTime(room.updatedAt)}</DetailRow> : null}
          </dl>
          {room.description ? (
            <div className="mt-4 border-t border-border pt-4">
              <h3 className="text-[13.5px] text-muted-foreground">Description</h3>
              <p className="mt-1.5 whitespace-pre-line text-[14.5px]">{room.description}</p>
            </div>
          ) : null}
        </Card>
      </div>
    </>
  );
}