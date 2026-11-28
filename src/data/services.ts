import type { Service } from "../types";

// Ordered as in the Penpot board: two rows of three cards, six services total.
export const services: Service[] = [
  {
    id: "classic-haircut",
    name: "Classic Haircut",
    description: "A clean, considered cut shaped to your face and routine.",
    price: "120 MAD",
    duration: "30 min",
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt",
    description: "Sharp lines, soft edges, and a proper hot-towel finish.",
    price: "80 MAD",
    duration: "20 min",
  },
  {
    id: "hair-and-beard",
    name: "Hair + Beard",
    description: "The full sit-down. Both, done together, done right.",
    price: "180 MAD",
    duration: "45 min",
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    description: "Patient, quick and easy — little legends welcome.",
    price: "90 MAD",
    duration: "20 min",
  },
  {
    id: "straight-razor-shave",
    name: "Straight Razor Shave",
    description: "A close, classic shave with warm lather and cool balm.",
    price: "110 MAD",
    duration: "30 min",
  },
  {
    id: "hair-coloring",
    name: "Hair Coloring",
    description: "Natural-looking colour, mixed and matched for you.",
    price: "from 250 MAD",
    duration: "60 min",
  },
];
