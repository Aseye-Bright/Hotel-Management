/**
 * Landing page photos: 17 slots.
 *
 * Until you add a photo, each slot shows a grey placeholder that names the slot and the file it expects.
 * To use a real photo:
 *   1. Save it in  public/landing/  with exactly the file name listed here (jpg or webp, see the size note).
 *   2. Add that file name to UPLOADED below. That slot now serves /landing/<file>.
 * Using Cloudinary (or any URL) instead? Set `url` on that slot, e.g. { ...slot, url: "https://res.cloudinary.com/..." }.
 */
export const UPLOADED: string[] = [
  // "hero.jpg",
  // "room-standard.jpg",
];

type Slot = {
  /** File name expected in public/landing/ */
  file: string;
  label: string;
  width: number;
  height: number;
  alt: string;
  /** Optional full URL (Cloudinary etc). Wins over the local file and the placeholder. */
  url?: string;
};

function placeholder(label: string, file: string, w: number, h: number): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">` +
    `<rect width="100%" height="100%" fill="#8d9a92"/>` +
    `<text x="50%" y="48%" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.round(w / 16)}" fill="#ffffff">${label}</text>` +
    `<text x="50%" y="56%" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.round(w / 28)}" fill="#e9ebe9">${file}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function resolve(slot: Slot): { src: string; width: number; height: number; alt: string } {
  const src = slot.url ?? (UPLOADED.includes(slot.file) ? `/landing/${slot.file}` : placeholder(slot.label, slot.file, slot.width, slot.height));
  return { src, width: slot.width, height: slot.height, alt: slot.alt };
}

const P = { w: 1000, h: 1250 }; // portrait 4:5

export const IMAGES = {
  // 1. Opening. Portrait 4:5, a warm hotel exterior or a lit signature room.
  hero: resolve({ file: "hero.jpg", label: "Photo 1 - Hero", width: P.w, height: P.h, alt: "The hotel entrance glowing warmly at dusk" }),

  // 2-7. Rooms track. Portrait 4:5 (taller is fine, it is cropped to fill).
  roomStandard: resolve({ file: "room-standard.jpg", label: "Photo 2 - Standard room", width: P.w, height: P.h, alt: "A standard room with a double bed and a work desk" }),
  roomDeluxe: resolve({ file: "room-deluxe.jpg", label: "Photo 3 - Deluxe room", width: P.w, height: P.h, alt: "A deluxe room with a king bed and a reading corner" }),
  roomExecutive: resolve({ file: "room-executive.jpg", label: "Photo 4 - Executive room", width: P.w, height: P.h, alt: "An executive room with a large desk by the window" }),
  roomFamily: resolve({ file: "room-family.jpg", label: "Photo 5 - Family room", width: P.w, height: P.h, alt: "A bright family room with two beds and space to play" }),
  roomSuite: resolve({ file: "room-suite.jpg", label: "Photo 6 - Suite", width: P.w, height: P.h, alt: "A suite with a separate living room and a deep bath" }),
  roomPresidential: resolve({ file: "room-presidential.jpg", label: "Photo 7 - Presidential suite", width: P.w, height: P.h, alt: "The presidential suite with a dining table and a private terrace" }),

  // 8-13. Facilities list. Portrait 4:5, one photo shows at a time beside the list.
  facPool: resolve({ file: "fac-pool.jpg", label: "Photo 8 - Pool", width: P.w, height: P.h, alt: "The outdoor pool with loungers in the morning light" }),
  facRestaurant: resolve({ file: "fac-restaurant.jpg", label: "Photo 9 - Restaurant", width: P.w, height: P.h, alt: "Tables set for dinner in the hotel restaurant" }),
  facSpa: resolve({ file: "fac-spa.jpg", label: "Photo 10 - Spa", width: P.w, height: P.h, alt: "A quiet spa treatment room with towels and candles" }),
  facGym: resolve({ file: "fac-gym.jpg", label: "Photo 11 - Gym", width: P.w, height: P.h, alt: "The hotel gym with weights and a window view" }),
  facRooftop: resolve({ file: "fac-rooftop.jpg", label: "Photo 12 - Rooftop lounge", width: P.w, height: P.h, alt: "The rooftop lounge with seats around a fire pit" }),
  facConference: resolve({ file: "fac-conference.jpg", label: "Photo 13 - Conference hall", width: P.w, height: P.h, alt: "The conference hall set up with a stage and rows of chairs" }),

  // 14. Event planning. Landscape 4:3.
  events: resolve({ file: "events.jpg", label: "Photo 14 - Events", width: 1200, height: 900, alt: "A banquet hall laid out for a wedding reception" }),

  // 15. Weekend package. Tall portrait 2:3, keep the subject in the upper middle.
  weekend: resolve({ file: "weekend.jpg", label: "Photo 15 - Weekend stay", width: 1000, height: 1500, alt: "A breakfast tray on a bed beside a sunny window" }),

  // 16. How a stay works. Portrait 4:5. Shown twice (grey, then colour) by the scroll effect.
  stay: resolve({ file: "stay.jpg", label: "Photo 16 - Your stay", width: P.w, height: P.h, alt: "A front desk host handing a guest a room key" }),

  // 17. Rooftop lounge in the evening. Cropped to a circle: keep the subject in the centre.
  lounge: resolve({ file: "lounge.jpg", label: "Photo 17 - Evening lounge", width: 1200, height: 900, alt: "The rooftop lounge lit with lanterns at dusk" }),
};
