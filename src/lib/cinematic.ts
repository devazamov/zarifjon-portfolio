export const CINE_FRAME_COUNT = 169;

export const cineFramePath = (n: number) =>
  `/frames2/frame_${String(n).padStart(4, "0")}.jpg`;

export type Beat = {
  id: string;
  show: number;
  hide: number;
  label: string;
  quote: string;
  speaker: string;
  film: string;
};

export const BEATS: Beat[] = [
  {
    id: "b1",
    show: 0.1,
    hide: 0.3,
    label: "01 — Ignition",
    quote:
      "Hammasi bitta g'oya bilan boshlandi. Texnologiya orqali odamlar hayotini o'zgartirish mumkinligiga ishondim.",
    speaker: "Zarifjon A'zamov",
    film: "2025 — BOSHLANISH",
  },
  {
    id: "b2",
    show: 0.35,
    hide: 0.55,
    label: "02 — Sync",
    quote:
      "Dasturlash, sun'iy intellekt, dizayn va mahsulot yaratishni o'rgandim. Har bir kun yangi qadam bo'ldi.",
    speaker: "Zarifjon A'zamov",
    film: "O'SISH DAVRI",
  },
  {
    id: "b3",
    show: 0.6,
    hide: 0.8,
    label: "03 — Trajectory",
    quote:
      "Maqsadim oddiy dastur emas — millionlab inson foydalanadigan texnologiya yaratish.",
    speaker: "Zarifjon A'zamov",
    film: "KEYINGI BOSQICH",
  },
];

export const CINE_INTRO_FADE_END = 0.08;
