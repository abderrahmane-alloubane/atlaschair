export const siteConfig = {
  name: "Atlas Barber",
  city: "Casablanca",
  address: "12 Rue de la Liberté, Derb Ghallef, Casablanca",
  phone: "+212 6 61 23 45 67",
  phoneHref: "tel:+212661234567",
  whatsapp: "https://wa.me/212661234567",
  instagram: "https://www.instagram.com/atlasbarber",
  hours: [
    { day: "Today · Thursday", time: "09:00 – 19:00", today: true },
    { day: "Friday", time: "09:00 – 19:00" },
    { day: "Saturday", time: "08:30 – 18:00" },
    { day: "Sunday", time: "Closed" },
  ] as { day: string; time: string; today?: boolean }[],
};
