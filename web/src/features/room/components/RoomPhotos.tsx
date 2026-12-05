"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, Star, Trash2 } from "lucide-react";
import { deleteRoomImage, listRoomImages, setRoomCover } from "../api/images";
import { addPhoto } from "../lib/add-photo";
import { ACCEPT, MAX_IMAGES, MAX_MB } from "../lib/images";
import type { RoomImage } from "../types";

const iconBtn = "fy-focus grid h-8 min-w-8 place-items-center rounded-full bg-card/90 px-2 text-[12px] font-medium text-muted-foreground shadow-sm hover:text-foreground disabled:opacity-60";

/** Photos for a saved room. Every change here is saved straight away, separate from the room form. */
export default function RoomPhotos({ roomId }: { roomId: string }) {
  const [images, setImages] = useState<RoomImage[] | null>(null);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<string>();
  const [busy, setBusy] = useState<string>();
  const [confirm, setConfirm] = useState<string>();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    listRoomImages(roomId).then((r) => {
      if (!live) return;
      if (r.ok) setImages(r.data);
      else {
        setImages([]);
        setError(r.message);
      }
    });
    return () => {
      live = false;
    };
  }, [roomId]);

  const count = images?.length ?? 0;
  const working = Boolean(status || busy);

  async function onPick(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!images || files.length === 0) return;
    setError(undefined);
    const batch = files.slice(0, Math.max(0, MAX_IMAGES - images.length));
    let problem = files.length > batch.length ? `Only ${MAX_IMAGES} photos per room.` : undefined;
    let list = images;
    for (let i = 0; i < batch.length; i++) {
      setStatus(`Uploading ${i + 1} of ${batch.length}...`);
      const r = await addPhoto(roomId, batch[i]);
      if (!r.ok) {
        problem = r.message;
        break;
      }
      list = [...list, r.data];
      setImages(list);
    }
    setStatus(undefined);
    setError(problem);
  }

  async function makeCover(id: string) {
    setBusy(id);
    setError(undefined);
    const r = await setRoomCover(roomId, id);
    setBusy(undefined);
    if (!r.ok) return setError(r.message);
    setImages((cur) => cur?.map((i) => ({ ...i, cover: i.id === id })) ?? cur);
  }

  async function remove(id: string) {
    if (confirm !== id) {
      setConfirm(id);
      return;
    }
    setConfirm(undefined);
    setBusy(id);
    setError(undefined);
    const r = await deleteRoomImage(roomId, id);
    if (!r.ok) {
      setBusy(undefined);
      setError(r.message);
      return;
    }
    // Reload: if the cover was deleted, the server may have picked a new one.
    const fresh = await listRoomImages(roomId);
    setBusy(undefined);
    if (fresh.ok) setImages(fresh.data);
    else setImages((cur) => cur?.filter((i) => i.id !== id) ?? cur);
  }

  return (
    <section aria-label="Photos" className="grid gap-2.5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-[13.5px] font-medium text-muted-foreground">Photos</h3>
        <span className="text-[12.5px] text-[var(--fy-faint)]">
          {count}/{MAX_IMAGES}
        </span>
      </div>

      {images === null ? (
        <div aria-busy="true" className="h-24 animate-pulse rounded-xl bg-muted" />
      ) : images.length > 0 ? (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {images.map((img) => {
            const id = img.id;
            if (!id) return null;
            return (
              <li key={id} className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-full w-full object-cover" loading="lazy" />
                {img.cover ? <span className="absolute left-1.5 top-1.5 rounded-full bg-[var(--fy-600)] px-2 py-0.5 text-[11px] font-semibold text-white">Cover</span> : null}
                <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between gap-1">
                  {img.cover ? (
                    <span />
                  ) : (
                    <button type="button" disabled={working} onClick={() => makeCover(id)} aria-label="Make this the cover photo" className={iconBtn}>
                      <Star className="h-4 w-4" />
                    </button>
                  )}
                  <button type="button" disabled={working} onClick={() => remove(id)} aria-label={confirm === id ? "Confirm delete photo" : "Delete photo"} className={`${iconBtn} ${confirm === id ? "!bg-[var(--fy-rose)] !text-white" : ""}`}>
                    {confirm === id ? "Delete?" : <Trash2 className="h-4 w-4" />}
                  </button>
                </div>
                {busy === id ? <span className="absolute inset-0 animate-pulse bg-card/60" aria-hidden="true" /> : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-xl bg-muted px-3 py-4 text-center text-[13.5px] text-muted-foreground">No photos yet.</p>
      )}

      <input ref={input} type="file" accept={ACCEPT} multiple hidden onChange={onPick} />
      <button
        type="button"
        disabled={working || images === null || count >= MAX_IMAGES}
        onClick={() => input.current?.click()}
        className="fy-ghost fy-focus inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ImagePlus className="h-[18px] w-[18px]" aria-hidden="true" />
        {count >= MAX_IMAGES ? "Photo limit reached" : "Add photos"}
      </button>
      {status ? (
        <p role="status" className="text-[13px] text-muted-foreground">
          {status}
        </p>
      ) : (
        <p className="text-[12.5px] text-[var(--fy-faint)]">JPG, PNG or WebP, up to {MAX_MB} MB each. Photos save as soon as they upload.</p>
      )}
      {error ? (
        <p role="alert" className="text-[13px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
    </section>
  );
}