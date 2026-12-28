export const PHONE_DISPLAY = "(573) 691-9187";
export const PHONE_TEL = "tel:+15736919187";
export const LOGO_SRC = "/images/H2-Bulldozing-Logo-Transparent.png";
export const FACEBOOK_URL = "https://www.facebook.com/H2bulldozing";

export const SERVICES = [
  {
    id: "earthwork",
    title: "Earthwork & excavation",
    description: "Moving earth for improvements, access and new construction.",
  },
  {
    id: "clearing",
    title: "Land clearing",
    description: "Tell us about overgrowth, trees, brush and the area you want cleared.",
  },
  {
    id: "grading",
    title: "Grading & leveling",
    description: "Prepare uneven terrain and reshape existing ground for your next project.",
  },
  {
    id: "driveways",
    title: "Driveways & access",
    description: "Plan new access routes, driveway work and road improvements.",
  },
  {
    id: "ponds",
    title: "Ponds & drainage",
    description: "Discuss pond projects, water management and drainage needs.",
  },
  {
    id: "site-prep",
    title: "Site preparation",
    description: "Prepare the ground for a building, shop, farm improvement or development.",
  },
] as const;

export const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  "Culvert / Rock / Driveway",
] as const;

export const PROPERTY_TYPES = [
  "Residential",
  "Farm / Rural Property",
  "Commercial / Site Improvement",
] as const;

export const TIMELINES = [
  "As soon as possible",
  "Next 1–3 months",
  "Flexible / Planning ahead",
] as const;

export type ServiceTitle = (typeof SERVICE_OPTIONS)[number];
