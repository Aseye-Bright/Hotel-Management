import { ROOMS_PATH } from "../lib/constants";
import { IMAGES } from "./images";

/**
 * Landing page copy. Every fact here is INVENTED placeholder content (school project).
 * Change the words here; the markup in HomeView.tsx never needs touching for copy edits.
 * The hotel name itself comes from siteConfig in features/shared/lib/site.ts.
 */

export const CONTACT = {
  addressLines: ["14 Garden Avenue", "Your City"],
  phone: "+00 000 000 0000",
  phoneHref: "tel:+000000000000",
  email: "hello@hotel.example",
};

export const OPENING = {
  title: "Arrive tired. Leave rested.",
  cta: "Book a room",
  services: [
    { title: "Rooms", text: "Six room types, from a quiet standard room to the presidential suite. Pick your dates and see exactly what is free.", link: "Browse rooms \u2192", href: ROOMS_PATH },
    { title: "Dining", text: "Breakfast until 11:00, dinner in the restaurant and drinks on the rooftop, all under one roof.", link: "See facilities \u2192", href: "#collection" },
    { title: "Events", text: "Weddings, conferences and group stays, planned with you by our events team.", link: "Plan an event \u2192", href: "#plans" },
  ],
};

export const ROOMS_SECTION = {
  title: "Six rooms, one standard of rest",
  text: "Every guest sleeps differently. Six room types, each with crisp linen, quiet air conditioning and fast Wi-Fi, in the size that suits your stay.",
  note: "Six rooms",
  endTitle: "Not sure which room fits?",
  endText: "Tell the front desk who is travelling and for how long, and they will point you to the right one.",
  endCta: "Ask the front desk",
};

export const ROOMS = [
  { title: "Standard", text: "A calm double room for one or two, with a work desk, a rain shower and blackout curtains. The simplest good night's sleep in the house.", link: "View standard rooms \u2192", squiggle: "M2 24c10 2 16-12 28-14s20 12 32 8 10-8 12-10", img: IMAGES.roomStandard },
  { title: "Deluxe", text: "More floor and more window: a king bed, a reading corner and a bath with a view of the garden.", link: "View deluxe rooms \u2192", squiggle: "M4 30c18 2 34-2 44-12S64 4 74 4", img: IMAGES.roomDeluxe },
  { title: "Executive", text: "Built for work trips. A large desk, a coffee machine, late checkout and access to the executive lounge.", link: "View executive rooms \u2192", squiggle: "M2 10c8 0 12 14 22 16s16-18 28-18 14 10 22 12", img: IMAGES.roomExecutive },
  { title: "Family", text: "Two connected rooms or one large one, with beds for the children and space to spread out after a long day.", link: "View family rooms \u2192", squiggle: "M6 4c6 8-2 14 6 20s20 6 30 2 18-6 30-2", img: IMAGES.roomFamily },
  { title: "Suite", text: "A separate living room, a king bedroom and a deep bath. Room service arrives on a proper table.", link: "View suites \u2192", squiggle: "M2 18c14-12 26-12 34 0s22 12 38-6", img: IMAGES.roomSuite },
  { title: "Presidential", text: "The best corner of the top floor: two bedrooms, a dining table for eight, a private terrace and a host on call.", link: "View the presidential suite \u2192", squiggle: "M4 28c10-20 20-24 30-12s14 14 22 2 10-10 16-8", img: IMAGES.roomPresidential },
];

export const FACILITIES_SECTION = {
  title: "Six ways to unwind",
  text: "Everything below is on site. The pool and gym are free for guests; the rest is priced as shown. Ask at the front desk and we will book a time for you.",
};

// Exactly six rows: the photo animation is written for six.
export const FACILITIES = [
  { name: "Pool", text: "A heated outdoor pool with loungers, towels and a shaded corner for the children.", meta: "Open 06:00 to 21:00", link: "Ask about the pool \u2192", img: IMAGES.facPool },
  { name: "Restaurant", text: "Breakfast, lunch and dinner from a short menu that changes every week, with vegetarian dishes on every course.", meta: "Breakfast until 11:00", link: "Ask about dining \u2192", img: IMAGES.facRestaurant },
  { name: "Spa", text: "Massage, steam room and quiet rooms. Treatments are booked by the hour and can be added to any stay.", meta: "From $45 a treatment", link: "Ask about the spa \u2192", img: IMAGES.facSpa },
  { name: "Gym", text: "Weights, cardio and a stretching room, open early for flights and late for night owls.", meta: "Open 05:00 to 23:00", link: "Ask about the gym \u2192", img: IMAGES.facGym },
  { name: "Rooftop lounge", text: "Drinks and small plates above the city, with a fire pit for cooler evenings.", meta: "Open 16:00 to midnight", link: "Ask about the lounge \u2192", img: IMAGES.facRooftop },
  { name: "Conference hall", text: "A hall for up to 120 guests with a stage and screens, plus two smaller meeting rooms.", meta: "From $300 a day", link: "Ask about events \u2192", img: IMAGES.facConference },
];

export const EVENTS = {
  title: "An event planned before the first guest arrives",
  text: "Most events go wrong in the details nobody wrote down. Our events team plans the hall, the menu and the rooms for your guests, in that order.",
  img: IMAGES.events,
  cta: "Plan an event",
  note: "Quotes are free. Groups of ten rooms or more get 10% off the room rate.",
  steps: [
    { title: "Tell us the occasion", text: "The date, the number of guests and the kind of evening you have in mind." },
    { title: "We prepare an offer", text: "Within two working days you get a plan with the hall, the menu and a block of rooms, and a price that fits." },
    { title: "We host it", text: "On the day one coordinator stays with you, from set-up to the last guest's check-out." },
  ],
};

export const AROUND = {
  title: "Close to everything worth seeing",
  text: "Everything on this list is within thirty minutes of the front door. The desk books the tour, the taxi or the table.",
};

export const PLACES = [
  { name: "Harbour Market", distance: "5 min walk", note: "Fresh fish, fruit and crafts" },
  { name: "Old Town Square", distance: "8 min walk", note: "Cafes and street music" },
  { name: "Central Museum", distance: "10 min walk", note: "Free on the first Sunday" },
  { name: "Botanic Gardens", distance: "12 min walk", note: "Paths, ponds and a cafe" },
  { name: "Grand Cinema", distance: "6 min walk", note: "Late shows at the weekend" },
  { name: "Central Station", distance: "10 min by car", note: "Trains across the region" },
  { name: "City Beach", distance: "15 min by car", note: "Sand, surf and sunsets" },
  { name: "National Stadium", distance: "15 min by car", note: "Matches and concerts" },
  { name: "Craft Village", distance: "20 min by car", note: "Weavers, potters and painters" },
  { name: "The Airport", distance: "30 min by car", note: "Hourly shuttle from the desk" },
];

export const WEEKEND = {
  title: "Take the weekend",
  text: "Friday to Monday, the way a short break should feel: no alarm, no checkout rush, and breakfast whenever you wake.",
  cta: "Book the weekend",
  note: "Friday to Monday stays only, subject to availability.",
  img: IMAGES.weekend,
  // Exactly three days: the layout is a three column grid.
  days: [
    { name: "Friday", text: "Check in from noon, with a welcome drink on the terrace and a late table at the restaurant." },
    { name: "The weekend", text: "Breakfast in bed on Saturday, a $30 spa credit each and the pool to yourself before nine." },
    { name: "Monday", text: "Late checkout until 14:00 and a coffee for the road." },
  ],
};

export const STAY = {
  title: "From booking to check-out, no surprises",
  text: "You see the price before you book and the invoice before you leave. In between, the front desk does the rest.",
  price: "Free cancellation up to 48 hours before arrival",
  cta: "Book a room",
  img: IMAGES.stay,
  steps: [
    { title: "Find a room", text: "Pick your dates and guests and see what is free." },
    { title: "Reserve it", text: "Sign in, confirm and pay the way you prefer." },
    { title: "Check in", text: "Your key is ready from 14:00, and early arrivals can leave bags." },
    { title: "Check out", text: "Leave by 11:00 and settle the invoice from your account." },
  ],
};

export const FAQ = {
  title: "Before you arrive",
  items: [
    { q: "What time are check-in and check-out?", a: "Check-in is from 14:00 and check-out by 11:00. Early arrivals can leave bags with us, and a late checkout can be arranged at the desk." },
    { q: "Can I cancel my booking?", a: "Yes, free of charge up to 48 hours before arrival. After that the first night is charged." },
    { q: "Is breakfast included?", a: "Breakfast is served from 06:30 to 11:00 and is included in Deluxe rooms and above. For Standard rooms it is $12 a person." },
    { q: "Do you allow pets?", a: "Small pets are welcome in ground-floor rooms for $15 a night. Please tell us when you book." },
    { q: "Is there parking or an airport shuttle?", a: "Parking is free for guests. The airport shuttle runs every hour and costs $20 each way. Book it at the desk." },
  ],
};

export const LOUNGE = {
  lineA: "Drinks above the city",
  lineB: "every Friday",
  side: "Fridays 18:00 to 00:00. Live music and a resident bartender.",
  text: "Every Friday the rooftop lounge stays open late, with the sun gone and the city lit below. Guests get the first tables, and everyone is welcome.",
  link: "Reserve a table \u2192",
  img: IMAGES.lounge,
};

export const CONTACT_SECTION = {
  title: "Come and stay with us",
  hours: [
    ["Front desk", "24 hours"],
    ["Restaurant", "06:30 to 22:00"],
    ["Spa", "09:00 to 20:00"],
    ["Rooftop lounge", "Friday 18:00 to 00:00"],
  ] as const,
  formIntro: "Tell us about a booking, an event or a stay. A person at the front desk answers within one working day.",
  topics: ["A room booking", "An existing booking", "An event or group stay", "Something else"],
  sent: "Thank you. We will answer within one working day.",
  invalid: "Please add your name, an email address and a message.",
};

export const FOOTER_LINKS = [
  { label: "Rooms", href: ROOMS_PATH },
  { label: "Facilities", href: "#collection" },
  { label: "Events", href: "#plans" },
  { label: "Weekend break", href: "#try" },
  { label: "How a stay works", href: "#repairs" },
];
