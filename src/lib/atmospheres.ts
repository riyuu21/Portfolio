export type Atmosphere = "spring" | "summer" | "autumn" | "winter";

export const DEFAULT_ATMOSPHERE: Atmosphere = "spring";

export interface AtmosphereMeta {
  id: Atmosphere;
  label: string;
  jp: string;
  place: string;
  desc: string;
}

export const ATMOSPHERES: AtmosphereMeta[] = [
  {
    id: "spring",
    label: "Spring",
    jp: "春",
    place: "Kyoto, in bloom",
    desc: "Drifting petals, soft light, gentle warmth.",
  },
  {
    id: "summer",
    label: "Summer",
    jp: "夏",
    place: "Evening fields",
    desc: "Fireflies and deep greens after dusk.",
  },
  {
    id: "autumn",
    label: "Autumn",
    jp: "秋",
    place: "Maple season",
    desc: "Falling leaves, long amber light.",
  },
  {
    id: "winter",
    label: "Winter",
    jp: "冬",
    place: "First snowfall",
    desc: "Quiet snow, pale mountain light.",
  },
];

export function isAtmosphere(value: string | null): value is Atmosphere {
  return value === "spring" || value === "summer" || value === "autumn" || value === "winter";
}
