// Single source of truth for all site content.
// Anything marked `null` or left empty is intentionally NOT shown on the site until real details are added here.

export const photo = (id, w = 1600, q = 85) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

// Atmospheric stock photography (aerial / landscape). Swap for real drone shots when available.
export const IMG = {
  aerialHills: "1501854140801-50d01698950b",
  hills: "1470071459604-3b5ec3a7fe05",
  field: "1500382017468-9049fed747ef",
  farm: "1500076656116-558758c991c1",
  handshake: "1500937386664-56d1dfef3854",
  aerialLayout: "1524813686514-a57563d77965",
};

export const company = {
  name: "SH Infra Projects Pvt. Ltd.",
  short: "SH Infra",
  tagline: "Building trust, creating opportunities.",
  founded: "December 2025",
  address: ["104, Southern Part, Shilpaamam Lane", "Uppal Bhagayath, Hyderabad"],
  mapQuery: "Uppal Bhagayath, Hyderabad",
  chairman: "Rupani Venkatesh",
  // Fill these in to switch on contact details, the enquiry form and social icons.
  email: null,
  phone: null,
  enquiryEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || null,
  socials: [], // e.g. { label: "Instagram", href: "https://instagram.com/..." }
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
];

export const stats = [
  { value: 500, suffix: "+", label: "Plots sold to families" },
  { value: 4, suffix: "", label: "Projects launched" },
  { value: 64, suffix: "", label: "Acres under development" },
  { value: 2000, suffix: "+", label: "Associates in our network" },
];

export const services = [
  {
    title: "Open plot sales",
    text: "Residential open plots at prices an ordinary family can plan around, laid out with clear boundaries and wide access roads.",
    src: "/assets/residence-exterior.jpg",
    alt: "Modern residence with timber cladding and landscaped lawn",
  },
  {
    title: "Affordable land investment",
    text: "Budget-friendly plots for people who want to start with land and let the location grow with them.",
    src: "/assets/architecture-detail.jpg",
    alt: "Contemporary house with timber and glass facade",
  },
  {
    title: "Strategic location plots",
    text: "We choose land in emerging growth corridors, where roads, jobs and homes are heading, before prices catch up.",
    src: "/assets/residence-terrace.jpg",
    alt: "Residence with a glass-fronted terrace beside a pool",
  },
  {
    title: "DTCP approved plots",
    text: "Plots in DTCP-approved layouts wherever applicable, so buyers know the layout has cleared the planning authority.",
    src: "/assets/residence-lawn.jpg",
    alt: "Elegant family home set in a landscaped garden",
  },
];

// Only facts from the company profile are shown. `location`, `plots`, `amenities` stay hidden until provided.
export const projects = [
  {
    slug: "heaven-hills",
    name: "Heaven Hills",
    status: "Ongoing",
    acres: 20,
    scope: "Apartment development",
    client: "SH Infra",
    approval: null,
    location: null,
    plots: null,
    amenities: [],
    image: "/assets/heaven-hills-apartment.jpg",
    imageAlt: "Contemporary apartment building with balconies in warm daylight",
    photos: ["/assets/heaven-hills-tower.jpg", "/assets/interior-living.jpg", "/assets/interior-bedroom.jpg"],
    illustrative: true,
  },
  {
    slug: "hill-view-township",
    name: "Hill View Township",
    status: "Ongoing",
    acres: 16.5,
    scope: "DTCP layout, open plot development",
    client: "SH Infra",
    approval: "DTCP layout",
    location: null,
    plots: null,
    amenities: [],
    image: "/gallery/site-14.jpg",
    imageAlt: "Long layout road lined with kerbs and young trees",
    photos: ["/gallery/site-15.jpg", "/gallery/site-16.jpg", "/gallery/site-19.jpg"],
  },
  {
    slug: "golden-farms",
    name: "Golden Farms",
    status: "Completed",
    acres: 7.5,
    scope: "Open plot development",
    client: "SH Infra",
    approval: null,
    location: null,
    plots: null,
    amenities: [],
    image: "/gallery/site-21.jpg",
    imageAlt: "Open plots with newly planted saplings",
    photos: ["/gallery/site-22.jpg", "/gallery/site-23.jpg", "/gallery/site-18.jpg"],
  },
  {
    slug: "golden-farms-phase-1",
    name: "Golden Farms Phase 1",
    status: "Ongoing",
    acres: 20,
    scope: "Open plot development",
    client: "SH Infra",
    approval: null,
    location: null,
    plots: null,
    amenities: [],
    image: "/gallery/site-07.jpg",
    imageAlt: "Layout road with solar street lights and fresh plantation",
    photos: ["/gallery/site-08.jpg", "/gallery/site-20.jpg", "/gallery/site-17.jpg"],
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
