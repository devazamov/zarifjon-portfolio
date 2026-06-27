export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: "Code is the suit. Logic is the arc reactor.",
    speaker: "Zarifjon A'zamov",
    film: "ON ENGINEERING",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: "Full-Stack. Self-taught. Relentless.",
    speaker: "Zarifjon A'zamov",
    film: "ON CRAFT",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: "Build something a million people will use.",
    speaker: "Zarifjon A'zamov",
    film: "ON AMBITION",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
