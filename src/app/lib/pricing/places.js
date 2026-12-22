// Address search and road distance for the trip calculator, through the free public service of
// the French mapping agency (IGN Géoplateforme, no key, France only, 5 distance requests per second).
// Called by our server, so the visitor's browser never talks to it.
const API = "https://data.geopf.fr";

// Among streets of the same name, those near Paris come first.
const NEAR = { lat: 48.8566, lon: 2.3522 };

const round = (value) => Math.round(value * 1e5) / 1e5;

// Frequent departures and arrivals, found by name or by airport code. The public service knows
// addresses, stations and monuments but no hotels, so the palaces are listed here (positions of
// their official addresses). Another hotel = one more line.
export const FREQUENT_PLACES = [
  { label: "Paris Charles de Gaulle (CDG)", words: "aeroport airport roissy", lat: 49.0040, lon: 2.5711 },
  { label: "Paris Orly (ORY)", words: "aeroport airport", lat: 48.7289, lon: 2.3655 },
  { label: "Paris Le Bourget (LBG)", words: "aeroport airport", lat: 48.9557, lon: 2.4390 },
  { label: "Nice Côte d’Azur (NCE)", words: "aeroport airport", lat: 43.6652, lon: 7.2150 },
  { label: "Paris Beauvais (BVA)", words: "aeroport airport", lat: 49.4544, lon: 2.1128 },
  { label: "Bordeaux-Mérignac (BOD)", words: "aeroport airport", lat: 44.8307, lon: -0.7056 },
  { label: "Monaco", words: "monte carlo casino", lat: 43.7391, lon: 7.4279 },
  { label: "Paris Gare du Nord", words: "train station eurostar", lat: 48.8809, lon: 2.3553 },
  { label: "Paris Gare de Lyon", words: "train station", lat: 48.8443, lon: 2.3744 },
  { label: "Disneyland Paris", words: "", lat: 48.8703, lon: 2.7797 },
  { label: "Château de Versailles", words: "palace", lat: 48.8044, lon: 2.1232 },
  { label: "Ritz Paris", words: "hotel", lat: 48.868, lon: 2.3289 },
  { label: "Four Seasons George V, Paris", words: "hotel", lat: 48.8688, lon: 2.3008 },
  { label: "Hôtel de Crillon, Paris", words: "hotel", lat: 48.8673, lon: 2.3211 },
  { label: "Le Meurice, Paris", words: "hotel", lat: 48.8652, lon: 2.3281 },
  { label: "Le Bristol, Paris", words: "hotel", lat: 48.8717, lon: 2.3148 },
  { label: "Hôtel Plaza Athénée, Paris", words: "hotel", lat: 48.8662, lon: 2.3044 },
  { label: "The Peninsula Paris", words: "hotel", lat: 48.871, lon: 2.2933 },
  { label: "Shangri-La Paris", words: "hotel", lat: 48.8638, lon: 2.2932 },
  { label: "Mandarin Oriental, Paris", words: "hotel", lat: 48.8671, lon: 2.3271 },
  { label: "Park Hyatt Paris-Vendôme", words: "hotel", lat: 48.8688, lon: 2.3306 },
  { label: "Le Royal Monceau, Paris", words: "hotel raffles", lat: 48.8758, lon: 2.3003 },
  { label: "Cheval Blanc Paris", words: "hotel", lat: 48.8588, lon: 2.3421 },
  { label: "Hôtel Lutetia, Paris", words: "hotel", lat: 48.8512, lon: 2.3272 },
  { label: "La Réserve Paris", words: "hotel", lat: 48.8697, lon: 2.3133 },
  { label: "Carlton Cannes", words: "hotel", lat: 43.5493, lon: 7.0271 },
  { label: "Hôtel Martinez, Cannes", words: "hotel", lat: 43.5478, lon: 7.0306 },
  { label: "Hôtel Barrière Le Majestic, Cannes", words: "hotel", lat: 43.5509, lon: 7.0199 },
  { label: "Hôtel du Cap-Eden-Roc, Antibes", words: "hotel", lat: 43.549, lon: 7.1207 },
  { label: "Le Negresco, Nice", words: "hotel", lat: 43.6943, lon: 7.2581 },
];

const plain = (text) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function frequentPlaces(query) {
  const wanted = plain(query).split(" ").filter(Boolean);
  return FREQUENT_PLACES.filter(({ label, words }) => {
    const text = plain(`${label} ${words}`).split(" ");
    return wanted.every((word) => text.some((candidate) => candidate.startsWith(word)));
  }).map(({ label, lat, lon }) => ({ label, lat, lon }));
}

// Mainland France, Corsica and Monaco: the area covered by the route service.
export const inFrance = (place) =>
  Number.isFinite(place?.lat) && Number.isFinite(place?.lon) &&
  place.lat > 41 && place.lat < 51.5 && place.lon > -5.5 && place.lon < 10;

// Below this score (0 to 1) the service is only guessing: better no answer than a wrong place.
const MINIMUM_SCORE = 0.5;

const first = (value) => (Array.isArray(value) ? value[0] : value);

function toPlace({ properties: p, geometry }) {
  const [lon, lat] = geometry.coordinates;
  let label = p.label;
  if (!label) {
    const name = first(p.name) ?? p.toponym;
    const town = [first(p.postcode), first(p.city)].filter(Boolean).join(" ");
    label = town && !town.endsWith(String(name)) ? `${name}, ${town}` : name;
  }
  return { label, lat: round(lat), lon: round(lon) };
}

async function get(path, params) {
  const res = await fetch(`${API}${path}?${new URLSearchParams(params)}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Géoplateforme ${res.status}`);
  return res.json();
}

export async function searchPlaces(query) {
  const frequent = frequentPlaces(query);
  let found = [];
  try {
    const data = await get("/geocodage/search", { q: query, index: "address,poi", limit: 10, autocomplete: 1, ...NEAR });
    found = (data.features ?? [])
      .filter(({ properties }) => properties.score >= MINIMUM_SCORE)
      .map(toPlace)
      .filter((place) => place.label && inFrance(place));
  } catch (error) {
    if (!frequent.length) throw error;
  }
  const seen = new Set();
  return [...frequent, ...found].filter(({ label }) => !seen.has(label) && seen.add(label)).slice(0, 7);
}

// Road distance in kilometres, fastest route by car.
export async function roadDistance(from, to) {
  const data = await get("/navigation/itineraire", {
    resource: "bdtopo-osrm",
    profile: "car",
    optimization: "fastest",
    start: `${from.lon},${from.lat}`,
    end: `${to.lon},${to.lat}`,
    distanceUnit: "kilometer",
    getSteps: "false",
  });
  return Number(data.distance);
}
