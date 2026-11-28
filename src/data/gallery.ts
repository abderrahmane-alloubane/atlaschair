import type { GalleryImage } from "../types";
import atlas1 from "../assets/images/atlas-1.jpg";
import atlas2 from "../assets/images/atlas-2.jpg";
import atlas3 from "../assets/images/atlas-3.jpg";
import atlas5 from "../assets/images/atlas-5.jpg";
import atlas6 from "../assets/images/atlas-6.jpg";
import atlas7 from "../assets/images/atlas-7.jpg";
import atlas8 from "../assets/images/atlas-8.jpg";

// Seven photos plus the copper Instagram tile, in the order on the board.
export const gallery: GalleryImage[] = [
  { src: atlas1, alt: "The front of the shop in Casablanca" },
  { src: atlas2, alt: "A barber at work" },
  { src: atlas3, alt: "Hot towels ready for a shave" },
  { src: atlas5, alt: "A fresh cut in the chair" },
  { src: atlas6, alt: "Clients in the shop" },
  { src: atlas7, alt: "The waiting area" },
  { src: atlas8, alt: "Inside the barbershop" },
];
