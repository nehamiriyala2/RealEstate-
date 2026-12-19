// Single source of truth for all site content.
// Replace the Unsplash stock photos in `photo()` calls with real site photography when available.

export const photo = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  field: "1500382017468-9049fed747ef",
  hills: "1470071459604-3b5ec3a7fe05",
  farm: "1500076656116-558758c991c1",
  aerialHomes: "1516156008625-3a9d6067fab5",
  aerialLayout: "1524813686514-a57563d77965",
  blueprint: "1503387762-592deb58ef4e",
  survey: "1541888946425-d81bb19240f5",
  works: "1504307651254-35680f356dfd",
  key: "1560518883-ce09059eeffa",
  lawn: "1558036117-15d82a90b9b1",
  mountains: "1464822759023-fed622ff2c3b",
  forest: "1473448912268-2022ce9509d8",
  villa: "1564013799919-ab600027ffc6",
};

export const company = {
  name: "SH Infra Projects Pvt. Ltd.",
  short: "SH Infra",
  tagline: "Building trust, creating opportunities.",
  founded: "December 2025",
  address: ["104, Southern Part, Shilpaamam Lane", "Uppal Bhagayath, Hyderabad"],
  mapQuery: "Uppal Bhagayath, Hyderabad",
  chairman: "Rupani Venkatesh",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
];

export const stats = [
  { value: 500, suffix: "+", label: "Plots sold" },
  { value: 4, suffix: "", label: "Projects launched" },
  { value: 64, suffix: "", label: "Acres under development" },
  { value: 2000, suffix: "+", label: "Associates in our network" },
];

export const services = [
  {
    title: "Open plot sales",
    text: "Residential open plots at prices an ordinary family can plan around, laid out with clear boundaries and wide access roads.",
    img: IMG.aerialLayout,
  },
  {
    title: "Affordable land investment",
    text: "Budget-friendly plots for people who want to start with land and let the location grow with them.",
    img: IMG.field,
  },
  {
    title: "Strategic location plots",
    text: "We choose land in emerging growth corridors, where roads, jobs and homes are heading, before prices catch up.",
    img: IMG.hills,
  },
  {
    title: "DTCP approved plots",
    text: "Plots in DTCP-approved layouts wherever applicable, so buyers know the layout has cleared the planning authority.",
    img: IMG.blueprint,
  },
];

export const projects = [
  {
    slug: "heaven-hills",
    name: "Heaven Hills",
    status: "Ongoing",
    acres: 20,
    scope: "Open plot development",
    client: "SH Infra",
    img: IMG.hills,
  },
  {
    slug: "hill-view-township",
    name: "Hill View Township",
    status: "Ongoing",
    acres: 16.5,
    scope: "DTCP layout, open plot development",
    client: "SH Infra",
    img: IMG.aerialHomes,
  },
  {
    slug: "golden-farms",
    name: "Golden Farms",
    status: "Completed",
    acres: 7.5,
    scope: "Open plot development",
    client: "SH Infra",
    img: IMG.farm,
  },
  {
    slug: "golden-farms-phase-1",
    name: "Golden Farms Phase 1",
    status: "Ongoing",
    acres: 20,
    scope: "Open plot development",
    client: "SH Infra",
    img: IMG.lawn,
  },
];

export const gallery = [
  { src: "/gallery/site-01.jpg", cat: "Construction", alt: "Site office under construction behind the steel frame", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-02.jpg", cat: "Construction", alt: "Steel roof frame rising over the site buildings", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-03.jpg", cat: "Construction", alt: "Site buildings in progress across the open ground", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-04.jpg", cat: "Construction", alt: "Site buildings seen from the layout", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-05.jpg", cat: "Roads & Avenues", alt: "Concrete-edged road with plantation on both sides", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-06.jpg", cat: "Roads & Avenues", alt: "Avenue with solar street light and kerbs", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-07.jpg", cat: "Roads & Avenues", alt: "Layout road with solar street lights and fresh plantation", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-08.jpg", cat: "Roads & Avenues", alt: "Internal road with plots marked by kerb stones", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-09.jpg", cat: "Construction", alt: "Site buildings and water tank under construction", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-10.jpg", cat: "Construction", alt: "Site buildings and water tank in progress", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-11.jpg", cat: "Construction", alt: "Steel frame structure with water tank in the foreground", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-12.jpg", cat: "Construction", alt: "Water tank and site buildings at dusk", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-13.jpg", cat: "Construction", alt: "Water tank and site buildings at dusk", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-14.jpg", cat: "Roads & Avenues", alt: "Long layout road lined with kerbs and young trees", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-15.jpg", cat: "Roads & Avenues", alt: "Layout road with solar street light", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-16.jpg", cat: "Roads & Avenues", alt: "Wide internal road with street lights", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-17.jpg", cat: "Roads & Avenues", alt: "Solar street light along the layout road", ratio: "aspect-[3/4]" },
  { src: "/gallery/site-18.jpg", cat: "Roads & Avenues", alt: "Roadside plantation and kerb", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-19.jpg", cat: "Roads & Avenues", alt: "Layout avenue with solar street lights", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-20.jpg", cat: "Roads & Avenues", alt: "Layout avenue with solar street lights", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-21.jpg", cat: "Plots", alt: "Open plots with newly planted saplings", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-22.jpg", cat: "Plots", alt: "Plots bounded by concrete kerbs with plantation", ratio: "aspect-[4/3]" },
  { src: "/gallery/site-23.jpg", cat: "Plots", alt: "Plots bounded by concrete kerbs with plantation", ratio: "aspect-[4/3]" },
];
