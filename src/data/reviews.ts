import type { Review } from "../types";
import avatarOne from "../assets/images/atlas-10.jpg";
import avatarTwo from "../assets/images/atlas-9.jpg";
import avatarThree from "../assets/images/atlas-11.jpg";

export const reviews: Review[] = [
  {
    id: "karim",
    quote:
      "“I have been coming here for four years. The fade is always exactly right, and the boys remember how I like it.”",
    name: "Karim B.",
    meta: "Regular since 2021",
    avatar: avatarOne,
  },
  {
    id: "yassine",
    quote:
      "“Best hot-towel shave in Casablanca. Quiet, unhurried, and proper. Worth the trip across town.”",
    name: "Yassine M.",
    meta: "Regular since 2019",
    avatar: avatarTwo,
  },
  {
    id: "sofia",
    quote:
      "“Bring my son every other Saturday. Patient with him, brilliant with the clippers. We both leave happy.”",
    name: "Sofia R.",
    meta: "Regular since 2023",
    avatar: avatarThree,
  },
];
