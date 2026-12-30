// The pages designed by Gavin in December 2026 (Figma « Site No Limit Chauffeur »).
// Texts: messages/<locale>.json, namespace Landing.<name>. Here: the order of the
// sections, their photo, their pictogram and their light. `key` is the text block.
//
// photo.mobile: { height, sx, tx, sy, ty, fade }: the crop of the photo on a phone,
// as set in the Figma mobile file (share of the photo that is kept, and where).
import {
  diagonalA, diagonalB, diagonalC, diagonalD, diagonalE, glowLeft, glowRight, fadeTop,
  conciergeCards, conciergeRequests, roadshowNight, roadshowRail, roadshowCities,
} from "./gradient";

export { LANDING_LOCALES } from "./locales";

const LINKS = {
  home: "/",
  france: "/france",
  paris: "/france/city-paris",
  cannes: "/france/city-cannes",
  saintTropez: "/france/city-saint-tropez",
  bordeaux: "/france/city-bordeaux",
  courchevel: "/france/city-courchevel",
  megeve: "/france/city-megeve",
  tours: "/tours-in-france",
  monaco: "/france/city-monaco",
  milan: "/italy/city-milan",
  geneva: "/switzerland/city-geneva",
  london: "/england/city-london",
  airportTransfer: "/services/airport-transfer",
  hourly: "/services/hourly-chauffeur",
  conciergeries: "/professionals/conciergeries",
  travelAgencies: "/professionals/travel-agencies",
  eventOrganizers: "/professionals/event-organizers",
  shopping: "/services/luxury-shopping-chauffeur",
  roadshow: "/professionals/financial-roadshow",
  rolandGarros: "/events/roland-garros-chauffeur",
  airShow: "/events/paris-air-show-chauffeur",
  arc: "/events/prix-de-l-arc-de-triomphe-chauffeur",
  artBasel: "/events/art-basel-paris-chauffeur",
};
export { LINKS as LANDING_LINKS };

const wavesTop = (color) => ({ wave: "B", layers: [fadeTop(color)] });
const ending = (safetyPhoto) => [
  { type: "includes", key: "Includes", travel: "Travel" },
  { type: "safety", key: "Safety", photo: safetyPhoto },
  { type: "fleet" },
  { type: "closing" },
];

export const LANDING_PAGES = {
  ChauffeurHireHolidays: {
    path: "/services/chauffeur-hire-holidays",
    color: "#221d19",
    hero: { photo: "hol-hero", titleWidth: 976, mobile: { height: 560, sx: 0.404, tx: 0.098, fade: 0.45 } },
    sections: [
      { type: "glass", key: "Meaning", titleWidth: 514, ...wavesTop("#221d19") },
      { type: "split", key: "Transfers", photo: "hol-arrivals", titleWidth: 423, layers: [glowLeft("#8e9da9")] },
      { type: "band", key: "Duration", icon: "clock", titleWidth: 474, layers: [diagonalA("#535353")] },
      { type: "glass", key: "DayTrips", photo: "hol-daytrip", side: "end", mobile: { height: 460, sx: 0.492, tx: 0.114, fade: 0.45, top: 300 } },
      { type: "split", key: "Destinations", photo: "hol-como", side: "end", titleWidth: 481, layers: [diagonalC("#6e5e58")] },
      { type: "cards", key: "Groups", cards: ["family", "convoy"], gap: 30, layers: [diagonalA("#0f365e")] },
      { type: "glass", key: "Evenings", photo: "hol-restaurant", titleWidth: 600, mobile: { height: 460, sx: 0.492, tx: 0.034, fade: 0.45, top: 300 } },
      { type: "band", key: "Cost", icon: "quote", titleWidth: 520, layers: [diagonalB("#74605c")] },
      ...ending("safety"),
    ],
  },
  LuxuryConciergeService: {
    path: "/services/luxury-concierge-service",
    color: "#181008",
    hero: { photo: "con-hero", titleWidth: 1240, shift: 20, mobile: { height: 406, sx: 0.435, tx: 0.543, sy: 0.78, ty: 0.22, fade: 0.65 } },
    sections: [
      { type: "split", key: "Chauffeur", photo: "con-lobby", layers: [glowLeft("#c1946d"), "linear-gradient(180deg,#181008,#000)"] },
      { type: "cards", key: "Services", cards: ["driver", "hotel", "jet"], columns: 3, gap: 70, wave: "A", layers: [conciergeCards, "linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4))"] },
      { type: "strip", photo: "con-jet" },
      { type: "cards", key: "Requests", cards: ["dining", "ticket", "bags", "gift"], gap: 70, layers: [conciergeRequests] },
      { type: "band", key: "How", icon: "phone", titleWidth: 431, layers: [diagonalA("#2f3f68")] },
      { type: "glass", key: "NoMembership", photo: "con-paris", side: "end", titleWidth: 567, mobile: { height: 460, sx: 0.492, tx: 0.054, fade: 0.45, top: 300 } },
      { type: "split", key: "Europe", photo: "con-europe", side: "end", titleWidth: 423, layers: [diagonalB("#4a2914")] },
      { type: "band", key: "Cost", icon: "quote", titleWidth: 396 },
      { type: "includes", key: "Includes" },
      { type: "safety", key: "Safety", photo: "saf-night", titleWidth: 463 },
      { type: "closing" },
    ],
  },
  LuxuryShoppingChauffeur: {
    path: "/services/luxury-shopping-chauffeur",
    color: "#26221c",
    hero: { photo: "sho-hero", titleWidth: 899, shift: 20, mobile: { height: 560, sx: 0.404, tx: 0.218, fade: 0.45 } },
    sections: [
      { type: "split", key: "DoorToDoor", photo: "sho-door", layers: [glowLeft("#b08a64"), fadeTop("#26221c")] },
      { type: "band", key: "Stops", icon: "bags", titleWidth: 455, layers: [diagonalA("#6e604c")] },
      { type: "glass", key: "Premium", photo: "sho-interior", side: "start", titleWidth: 618, mobile: { height: 460, sx: 0.492, tx: 0.474, fade: 0.45, top: 300 } },
      { type: "photoCards", key: "Districts", cards: { paris: ["sho-paris", 531], london: ["sho-london", 448], milan: ["sho-milan"], geneva: ["sho-geneva"] }, titleWidth: 604, layers: [diagonalC("#6e604c")] },
      { type: "cards", key: "Appointments", cards: ["calendar", "quote"], gap: 70, layers: [diagonalA("#2f3f68")] },
      { type: "band", key: "Cost", icon: "dollar", titleWidth: 441, layers: [diagonalD("#2f3f68")] },
      ...ending("saf-chauffeur"),
    ],
  },
  CorporateTransportation: {
    path: "/professionals/corporate-transportation",
    color: "#1a1f22",
    hero: { photo: "cor-hero", titleWidth: 900, mobile: { height: 468, sx: 0.435, tx: 0.033, sy: 0.9, ty: 0, fade: 0.6 } },
    sections: [
      { type: "glass", key: "Who", titleWidth: 594, ...wavesTop("#1a1f22") },
      { type: "split", key: "Pickups", photo: "hol-arrivals", titleWidth: 458, layers: [glowLeft("#8e9da9")] },
      { type: "cards", key: "Meetings", cards: ["clock", "driver"], gap: 70, layers: [diagonalA("#5e5244")] },
      { type: "glass", key: "Delegations", photo: "cor-delegation", mobile: { height: 460, sx: 0.492, tx: 0.508, fade: 0.45, top: 300 } },
      { type: "band", key: "Events", icon: "convoy", titleWidth: 402, layers: [diagonalB("#5e5244")] },
      { type: "split", key: "Recurring", photo: "cor-recurring", side: "end", layers: [glowRight("#a88f6e")] },
      { type: "band", key: "Providers", icon: "badge", titleWidth: 504 },
      { type: "split", key: "Europe", photo: "cor-city", titleWidth: 498, layers: [glowLeft("#8f8f8a")] },
      ...ending("saf-night"),
    ],
  },
  FinancialRoadshow: {
    path: "/professionals/financial-roadshow",
    color: "#241c14",
    hero: { photo: "roa-hero", titleWidth: 941, mobile: { height: 410, sx: 0.452, tx: 0.114, sy: 0.82, ty: 0, fade: 0.65 } },
    sections: [
      { type: "split", key: "What", photo: "cor-recurring", titleWidth: 463, layers: [glowLeft("#a88f6e"), roadshowNight, fadeTop("#241c14")] },
      { type: "itinerary", key: "Itinerary", cards: { clock: 425, phone: 408, lock: 378, plane: 358 }, wave: "A", layers: [roadshowRail, "linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.65))"] },
      { type: "photoCards", key: "Cities", cards: { paris: ["roa-defense"], london: ["roa-city", 354], geneva: ["roa-geneva"], milan: ["roa-milan"] }, titleWidth: 622, layers: [roadshowCities] },
      ...ending("saf-night"),
    ],
  },
  ParisAirShow: {
    path: "/events/paris-air-show-chauffeur",
    color: "#141c28",
    hero: { photo: "air-hero", titleWidth: 799, mobile: { height: 406, sx: 0.435, tx: 0.033, sy: 0.78, ty: 0, fade: 0.6, top: 340 } },
    sections: [
      { type: "split", key: "Days", photo: "air-trade", titleWidth: 432, layers: [glowLeft("#5d7387"), fadeTop("#141c28")] },
      { type: "cards", key: "Gate", cards: ["gate", "badge"], gap: 30, titleWidth: 684 },
      { type: "band", key: "Traffic", icon: "clock", titleWidth: 402, layers: [diagonalA("#2e3a40")] },
      { type: "glass", key: "Delegation", photo: "air-delegation", side: "end", titleWidth: 695, mobile: { height: 400, sx: 0.4, tx: 0.02, fade: 0.75, top: 350 } },
      { type: "split", key: "Meetings", photo: "roa-defense", side: "end", titleWidth: 355, layers: [diagonalB("#2e3a40")] },
      { type: "glass", key: "Jets", photo: "air-jet", titleWidth: 690, mobile: { height: 400, sx: 0.388, tx: 0.596, fade: 0.8, top: 370 } },
      { type: "band", key: "Airports", icon: "plane", titleWidth: 477, layers: [diagonalB("#6e3a1a")] },
      { type: "glass", key: "Cost", icon: "quote", titleWidth: 578, wave: "B" },
      ...ending("saf-bourget"),
    ],
  },
  EventsFrance: {
    path: "/events/france",
    color: "#221a0c",
    hero: { photo: "con-paris", titleWidth: 900, shift: 20, mobile: { height: 448, sx: 0.5, tx: 0.25, fade: 0.5 } },
    sections: [
      { type: "links", key: "Events", group: "events", titleWidth: 700, layers: [fadeTop("#221a0c")] },
      { type: "band", key: "Planning", icon: "calendar", titleWidth: 528, layers: [diagonalA("#6a5e4e")] },
      { type: "split", key: "Cities", photo: "hol-hero", titleWidth: 481, layers: [glowLeft("#8e9da9")] },
      { type: "links", key: "Tours", group: "tours", titleWidth: 700, layers: [diagonalB("#4a4020")] },
      ...ending("saf-chauffeur"),
    ],
  },
  RolandGarros: {
    path: "/events/roland-garros-chauffeur",
    color: "#2a140a",
    hero: { photo: "rol-hero", titleWidth: 1015, shift: 20, mobile: { height: 448, sx: 0.353, tx: 0.123, sy: 0.7, ty: 0.3, fade: 0.6 } },
    sections: [
      { type: "split", key: "Sessions", photo: "rol-day", titleWidth: 390, layers: [glowLeft("#b0a68f"), fadeTop("#2a140a")] },
      { type: "cards", key: "Checkpoints", cards: ["gate", "ticket"], gap: 30, titleWidth: 684, layers: [diagonalA("#455977")] },
      { type: "glass", key: "Return", photo: "rol-night", side: "start", mobile: { height: 400, sx: 0.349, tx: 0.445, fade: 0.85, top: 380 } },
      { type: "band", key: "MatchDays", icon: "clock", titleWidth: 528, layers: [diagonalB("#4a4020")] },
      { type: "split", key: "Airports", photo: "hol-arrivals", side: "end", layers: [glowRight("#8e9da9")] },
      { type: "cards", key: "Hospitality", cards: ["convoy", "car"], gap: 30 },
      { type: "band", key: "Cost", icon: "quote", titleWidth: 365 },
      { type: "glass", key: "Dates", icon: "calendar", titleWidth: 508, wave: "B" },
      ...ending("saf-chauffeur"),
    ],
  },
  ArcDeTriomphe: {
    path: "/events/prix-de-l-arc-de-triomphe-chauffeur",
    color: "#221a0c",
    hero: { photo: "arc-hero", titleWidth: 985, shift: 22, mobile: { height: 448, sx: 0.353, tx: 0.243, sy: 0.7, ty: 0.3, fade: 0.6 } },
    sections: [
      { type: "split", key: "RaceDays", photo: "arc-day", titleWidth: 659, layers: [glowLeft("#b08a3c"), fadeTop("#221a0c")] },
      { type: "cards", key: "DropOff", cards: ["gate", "ticket"], gap: 30, titleWidth: 668, layers: [diagonalA("#6a5e4e")] },
      { type: "glass", key: "DressCode", photo: "arc-dress", side: "end", titleWidth: 518, mobile: { height: 460, sx: 0.492, tx: 0.034, fade: 0.45, top: 300 } },
      { type: "split", key: "LastRace", photo: "arc-evening", side: "end", titleWidth: 424, layers: [diagonalB("#6a5e4e")] },
      { type: "band", key: "Airports", icon: "plane", titleWidth: 531, layers: [diagonalE("#2e3a40")] },
      { type: "cards", key: "Hospitality", cards: ["convoy", "badge"], gap: 30, titleWidth: 642, layers: [diagonalB("#2e3a40")] },
      ...ending("saf-chauffeur"),
    ],
  },
  // Not in Gavin's file: built with Yann on the same model (29/12/2026).
  ArtBasel: {
    path: "/events/art-basel-paris-chauffeur",
    color: "#1c1a1f",
    hero: { photo: "art-hero", titleWidth: 985, shift: 26, mobile: { height: 448, sx: 0.42, tx: 0.36, sy: 0.84, ty: 0.12, fade: 0.6 } },
    sections: [
      { type: "split", key: "Days", photo: "art-fair", titleWidth: 480, layers: [glowLeft("#9a8f86"), fadeTop("#1c1a1f")] },
      { type: "cards", key: "DropOff", cards: ["gate", "ticket"], gap: 30, titleWidth: 684, layers: [diagonalA("#4a4658")] },
      { type: "glass", key: "City", photo: "con-paris", side: "end", titleWidth: 600, mobile: { height: 460, sx: 0.492, tx: 0.054, fade: 0.45, top: 300 } },
      { type: "split", key: "Evenings", photo: "art-evening", titleWidth: 480, layers: [glowLeft("#b08a64")] },
      { type: "band", key: "Traffic", icon: "clock", titleWidth: 474, layers: [diagonalB("#4a4658")] },
      { type: "split", key: "Airports", photo: "hol-arrivals", side: "end", titleWidth: 480, layers: [glowRight("#8e9da9")] },
      { type: "cards", key: "Hospitality", cards: ["convoy", "driver"], gap: 30, titleWidth: 642, layers: [diagonalC("#5e5244")] },
      { type: "band", key: "Artworks", icon: "lock", titleWidth: 500 },
      { type: "band", key: "Cost", icon: "quote", titleWidth: 460, layers: [diagonalE("#4a4658")] },
      { type: "glass", key: "Dates", icon: "calendar", titleWidth: 560, wave: "B" },
      ...ending("saf-night"),
    ],
  },
};

export const landingPhoto = (name) => `/landing/${name}.webp`;
export const landingIcon = (name) => `/landing/pictos/${name}.svg`;
