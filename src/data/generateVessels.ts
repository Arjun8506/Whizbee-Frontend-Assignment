export type NavStatus = "underway" | "anchored" | "moored";

export interface Vessel {
  mmsi: string;
  name: string;
  lat: number;
  lon: number;
  sog: number;
  cog: number;
  heading: number;
  navStatus: NavStatus;
  timestamp: string;
}

const SEAS = [
  [15, 45, -60, -20],
  [-50, -5, -30, 5],
  [0, 18, 55, 72],
  [0, 16, 82, 93],
  [-45, -10, 55, 105],
  [10, 40, 145, 180],
  [10, 45, -180, -130],
  [-50, -5, -160, -90],
];

const AREAS = SEAS.map(([a, b, c, d]) => (b - a) * (d - c));
const TOTAL_AREA = AREAS.reduce((sum, area) => sum + area, 0);

function randomSea() {
  let pick = Math.random() * TOTAL_AREA;
  return SEAS.find((_, i) => (pick -= AREAS[i]) < 0) ?? SEAS[0];
}

const NAMES = [
  "PACIFIC STAR",
  "OCEAN TRADER",
  "GOLDEN SPIRIT",
  "NORDIC VOYAGER",
  "ATLANTIC PEARL",
  "CORAL HARMONY",
];

const COUNTRY_CODES = ["211", "235", "311", "353", "419", "477", "512", "563"];

export function generateVessels(count = 10000): Vessel[] {
  const vessels: Vessel[] = [];
  const timestamp = new Date().toISOString();

  for (let i = 0; i < count; i++) {
    const [minLat, maxLat, minLon, maxLon] = randomSea();

    const lat = minLat + Math.random() * (maxLat - minLat);
    const lon = minLon + Math.random() * (maxLon - minLon);

    const statusRoll = Math.random();

    let navStatus: NavStatus;

    if (statusRoll < 0.85) {
      navStatus = "underway";
    } else if (statusRoll < 0.95) {
      navStatus = "anchored";
    } else {
      navStatus = "moored";
    }

    const cog = Math.floor(Math.random() * 360);
    const heading = (cog + Math.floor(Math.random() * 11) - 5 + 360) % 360;

    const sog =
      navStatus === "underway"
        ? Number((5 + Math.random() * 20).toFixed(1))
        : 0;

    vessels.push({
      mmsi:
        COUNTRY_CODES[i % COUNTRY_CODES.length] + String(i).padStart(6, "0"),
      name: NAMES[Math.floor(Math.random() * NAMES.length)],
      lat: Number(lat.toFixed(5)),
      lon: Number((((lon + 540) % 360) - 180).toFixed(5)),
      sog,
      cog,
      heading,
      navStatus,
      timestamp,
    });
  }

  return vessels;
}
