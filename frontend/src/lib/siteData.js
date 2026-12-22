export const nav = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  {
    label: "Solar modules",
    to: "/solar-modules",
    children: [
      { label: "N-type module", to: "/solar-modules/n-type" },
      { label: "P-type module", to: "/solar-modules/p-type" },
      { label: "Made in USA", to: "/solar-modules/made-in-usa" },
      { label: "Residential module", to: "/solar-modules/residential" },
    ],
  },
  {
    label: "Energy storage",
    to: "/energy-storage",
    children: [
      { label: "Electric energy storage", to: "/energy-storage/electric-energy-storage" },
      { label: "Commercial & industrial", to: "/energy-storage/industrial-commercial" },
      { label: "Data center energy storage", to: "/energy-storage/data-center-energy-storage" },
      { label: "Sodium battery energy storage", to: "/energy-storage/sodium-battery-energy-storage" },
    ],
  },
  {
    label: "Battery cells",
    to: "/battery-cells",
    children: [
      { label: "Prismatic lithium-ion", to: "/battery-cells/prismatic-lithium-ion" },
      { label: "Prismatic sodium-ion", to: "/battery-cells/prismatic-sodium-ion" },
    ],
  },
  { label: "Contact us", to: "/contact" },
];

export const company = {
  name: "Konark Energy",
  address: "1560 E Southlake Blvd Suite 101, Southlake, TX 76092",
  email: "info@konarkinc.com",
  phone: "+1 214 366 0079",
  phoneHref: "tel:+12143660079",
};
