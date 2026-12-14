// Shapes returned by the backend API.
export type GuestType = "family" | "couple" | "workation" | "friends" | "general";

export type HomeCard = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  nightlyPrice: number;
  weekendPrice: number;
  compareAtPrice: number | null;
  minNights: number;
  view: string | null;
  wifiMbps: number | null;
  highlights: string[];
  goodFor: GuestType[];
  coverPhoto: string;
  propertyType: PropertyType;
  area: string | null;
  locationSlug: string | null;
  locationName: string | null;
};

export type PropertyType = "apartment" | "villa";

export type Photo = { id: number; url: string; alt: string; category: string; width: number | null; height: number | null };
export type Room = { id: number; name: string; description: string };
export type Amenity = { id: number; group: "comfort" | "kitchen" | "work" | "safety" | "outside"; label: string };
export type Review = { id: number; guestName: string; guestType: GuestType; rating: number; body: string; source: string; stayMonth: string };

export type HomeDetail = HomeCard & {
  story: string;
  houseRules: string[];
  checkInTime: string;
  checkOutTime: string;
  airbnbUrl: string | null;
  mapLat: number | null;
  mapLng: number | null;
  mapExact: boolean;
  location: { slug: string; name: string } | null;
  rooms: Room[];
  photos: Photo[];
  amenities: Amenity[];
  reviews: Review[];
};

export type Place = { id: number; name: string; category: string; description: string; minutesByCar: number | null; locationId: number | null };

export type SiteInfo = {
  hostName: string;
  phone: string;
  email: string;
  whatsappNumber: string;
  taxPercent: number;
  advancePercent: number;
  reviewCount: number;
};

export type Quote = {
  home: { slug: string; name: string };
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  breakdown: { night: string; price: number; label: string }[];
  subtotal: number;
  taxPercent: number;
  taxes: number;
  total: number;
  advancePercent: number;
  advance: number;
};

export type ApiError = { error: string; code?: string; taken?: string[]; maxGuests?: number; minNights?: number };

export type Holiday = { day: string; name: string };

/** A website image from /api/images, by key (hero, day-*, season-*, collection-*). */
export type SiteImage = { url: string; alt: string };
export type SiteImages = Record<string, SiteImage>;

/** A location card under the home page hero. */
export type Location = { slug: string; name: string; description: string; image: string; imageAlt: string; homeCount: number };
/** A home on a location page, with a few photos for the card slider and its amenities for chips and filters. */
export type LocationHome = HomeCard & { photos: { url: string; alt: string }[]; amenities: string[] };

/** Website text edited in the admin panel ("Website text"). See backend/src/lib/content.ts for the starting text. */
type Heading = { eyebrow: string; title: string; intro: string };
export type Policy = { title: string; summary: string; intro: string; updated: string; note: string; sections: { title: string; body: string }[] };
export type PolicyKey = "privacy" | "cancellation" | "terms";
export type SiteContent = {
  home: {
    heroNote: string;
    highlights: { title: string; text: string }[];
    locationsTitle: string;
    collection: Heading;
    guideCard: { title: string; badge: string };
    tripsCard: { title: string; badge: string; points: string[]; link: string };
    homes: Heading;
    day: { eyebrow: string; title: string };
    goodFor: { eyebrow: string; title: string };
    reviews: { eyebrow: string; title: string; description: string };
    around: Heading;
    seasons: Heading;
    faq: { eyebrow: string; title: string };
    contact: { title: string; text: string };
  };
  dayStory: { time: string; title: string; text: string; image: string }[];
  seasons: { name: string; months: string; temp: string; text: string; image: string }[];
  stayTypes: { type: Exclude<GuestType, "general">; slug: string; title: string; text: string }[];
  faqs: { q: string; a: string }[];
  about: { eyebrow: string; title: string; body: string };
  guide: { eyebrow: string; title: string; intro: string; gettingHereTitle: string; gettingHere: { title: string; text: string }[]; seasonsTitle: string };
  policies: { title: string; intro: string } & Record<PolicyKey, Policy>;
};
