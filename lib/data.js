// Single source of truth for all site content.
// Anything marked `null` or left empty is intentionally NOT shown on the site until real details are added here.

import { images } from "@/lib/images";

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
  tagline: "SH INFRA - Building Trust, Creating Opportunities.",
  founded: "December 2025",
  address: ["104, Southern Part, Shilpaamam Lane", "Uppal Bhagayath, Hyderabad"],
  mapQuery: "Uppal Bhagayath, Hyderabad",
  chairman: "Rupani Venkatesh",
  vision: "Making Land Ownership a Reality for Everyone.",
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
  { value: 500, suffix: "+", label: "Associates in our network" },
];

export const services = [
  {
    title: "Open plot sales",
    text: "Residential open plots at prices an ordinary family can plan around, laid out with clear boundaries and wide access roads.",
    src: images.service1,
    alt: "Numbered open plots beside a tree-lined avenue with street lights",
  },
  {
    title: "Affordable land investment",
    text: "Budget-friendly plots for people who want to start with land and let the location grow with them.",
    src: images.service3,
    alt: "Wide green open land under a clear sky",
  },
  {
    title: "Strategic location plots",
    text: "We choose land in emerging growth corridors, where roads, jobs and homes are heading, before prices catch up.",
    src: images.service2,
    alt: "Wide avenue with street lights, plantation and numbered plot markers",
  },
  {
    title: "DTCP approved plots",
    text: "Plots in DTCP-approved layouts wherever applicable, so buyers know the layout has cleared the planning authority.",
    src: images.service4,
    alt: "Open plots with plantation, a pergola and a landscaped avenue at sunset",
  },
];

// Only facts from the company profile are shown. `location`, `plots`, `amenities` stay hidden until provided.
export const projects = [
  {
    slug: "heaven-hills",
    name: "Heaven Hills",
    status: "Ongoing",
    acres: 20,
    scope: "Open plot development",
    client: "SH Infra",
    approval: null,
    location: "Marigadi",
    plots: 418,
    amenities: ["100% Vasthu", "Clear title", "Club house", "Cottage", "Swimming pool", "Children's play area", "Open events space", "Park", "8 fruit plants and 8 Malabar plants on every plot", "Drip irrigation for all plots", "Solar lights", "Curbing stones", "All roads 30 and 40 feet", "Entire layout boundary wall (precast)", "High-looking entrance arch", "Tap for each plot", "2 years free maintenance", "Spot registration", "Pollution-free environment"],
    highlights: ["2 km to TS Model School & College (Chowdaram Vill.)", "5 km to Jangaon Govt. Hospital", "5 km to Jangaon Medical College", "6 km to Jangaon Railway Station", "6 km to Jangaon District Court", "7 km to Jangaon Bus Stand", "8 minutes to Jangaon Industrial Park", "20 minutes to Kolanpak Jain Temple", "20 minutes to Telangana Kasi (Lord Shiva)", "30 minutes to YTD (Telangana Thirupathi)", "30 minutes to Madikonda IT Towers & SEZ", "30 minutes to Kazipet Railway Manufacturing Units", "35 minutes to Mallannagandi Water Falls", "35 minutes to RRR Road", "35 minutes to Swarnagiri Temple", "40 minutes to Kakatiya Textiles Park", "45 minutes to AIIMS Hospital, Bibi Nagar", "50 minutes to Mamnoor Airport (Warangal)", "50 minutes to Outer Ring Road (ORR)", "60 minutes to IT Raheja Mind Space (Pocharam)"],
    image: images.heavenHills,
    imageAlt: "Open plots beside a landscaped avenue with flowering trees at sunset",
    photos: ["/photos/site-20.jpg", "/photos/site-21.jpg", "/photos/site-22.jpg"],
    brochure: "/brochures/heaven-hills-brochure.pdf",
    layout: "/layouts/heaven-hills-layout.pdf",
    premium: true,
    illustrative: true,
  },
  {
    slug: "hill-view-township",
    layout: "/layouts/hill-view-township-layout.pdf",
    name: "Hill View Township",
    status: "Ongoing",
    acres: 16.5,
    scope: "DTCP layout, open plot development",
    client: "SH Infra",
    approval: "DTCP layout",
    location: null,
    plots: 222,
    amenities: [],
    image: images.hillView,
    imageAlt: "Open plots with a landscaped walkway, pergola and avenue at sunset",
    photos: ["/photos/site-15.jpg", "/photos/site-16.jpg", "/photos/site-19.jpg"],
    premium: true,
  },
  {
    slug: "golden-farms",
    name: "Golden Farms",
    status: "Completed",
    acres: 7.5,
    scope: "Open plot development",
    client: "SH Infra",
    approval: null,
    location: "Madharam (V) – Raghunathpalli (M), Warangal Highway, Jangaon",
    plots: 134,
    amenities: ["Drip irrigation", "Black top internal roads", "Curbing stones for footpath", "Compound boundary", "Solar street lights", "Grand entrance arch", "Premium guest house", "Free membership", "2 years free maintenance", "Farm plantation included: 4 Banganapalli mango trees and 2 Taiwan guava trees (3 years old)"],
    highlights: ["2 km to Quilashapur fort", "8 km to Jangaon railway station", "9 km to Jangaon medical college and district court", "8 km to Jangaon bus stand", "10 minutes to Jangaon industrial park", "10 km to Kallem textile park", "30 minutes to Yadadri temple", "35 minutes to Regional Ring Road (RRR)", "40 minutes to Mamunuru airport (Warangal)", "6 minutes to Hyderabad–Warangal NH-163"],
    image: "/photos/site-21.jpg",
    imageAlt: "Open plots with newly planted saplings",
    photos: ["/photos/site-22.jpg", "/photos/site-23.jpg", "/photos/site-18.jpg"],
    brochure: "/brochures/golden-farms-brochure.pdf",
    layout: "/layouts/golden-farms-layout.pdf",
    premium: true,
  },
  {
    slug: "golden-farms-phase-1",
    name: "Golden Farms Phase 1",
    status: "Ongoing",
    acres: 20,
    scope: "Open plot development",
    client: "SH Infra",
    approval: null,
    location: "Quilashapur (V), Raghunathpalli (M), Janagaon Dist.",
    plots: 470,
    amenities: ["Drip irrigation", "Black top internal roads", "Curbing stones", "Compound boundary", "Solar street lights", "Grand entrance arch", "Premium guest house", "Free membership", "2 years free maintenance"],
    highlights: ["2 km to Quilashapur fort", "8 km to Jangaon railway station", "9 km to Jangaon medical college and district court", "8 km to Jangaon bus stand", "10 minutes to Jangaon industrial park", "10 km to Kallem textile park", "30 minutes to Yadadri temple", "35 minutes to Regional Ring Road (RRR)", "40 minutes to Mamunuru airport (Warangal)", "6 minutes to Hyderabad–Warangal NH-163"],
    image: images.goldenFarmsPhase1,
    imageAlt: "Open plots beside a wide road with kerbs and green plantation at sunrise",
    photos: ["/photos/site-08.jpg", "/photos/site-20.jpg", "/photos/site-17.jpg"],
    brochure: "/golden-phase-1/golden-farms-phase-1-brochure.pdf",
    layout: "/layouts/golden-farms-phase-1-layout.pdf",
    premium: true,
  },
];

export const gallery = [
  { src: "/photos/site-05.jpg", cat: "Roads & Avenues", alt: "Concrete-edged road with plantation on both sides", ratio: "aspect-[4/3]" },
  { src: "/photos/site-06.jpg", cat: "Roads & Avenues", alt: "Avenue with solar street light and kerbs", ratio: "aspect-[4/3]" },
  { src: "/photos/site-07.jpg", cat: "Roads & Avenues", alt: "Layout road with solar street lights and fresh plantation", ratio: "aspect-[4/3]" },
  { src: "/photos/site-08.jpg", cat: "Roads & Avenues", alt: "Internal road with plots marked by kerb stones", ratio: "aspect-[4/3]" },
  { src: "/photos/site-14.jpg", cat: "Roads & Avenues", alt: "Long layout road lined with kerbs and young trees", ratio: "aspect-[4/3]" },
  { src: "/photos/site-15.jpg", cat: "Roads & Avenues", alt: "Layout road with solar street light", ratio: "aspect-[4/3]" },
  { src: "/photos/site-16.jpg", cat: "Roads & Avenues", alt: "Wide internal road with street lights", ratio: "aspect-[4/3]" },
  { src: "/photos/site-17.jpg", cat: "Roads & Avenues", alt: "Solar street light along the layout road", ratio: "aspect-[3/4]" },
  { src: "/photos/site-18.jpg", cat: "Roads & Avenues", alt: "Roadside plantation and kerb", ratio: "aspect-[4/3]" },
  { src: "/photos/site-19.jpg", cat: "Roads & Avenues", alt: "Layout avenue with solar street lights", ratio: "aspect-[4/3]" },
  { src: "/photos/site-20.jpg", cat: "Roads & Avenues", alt: "Layout avenue with solar street lights", ratio: "aspect-[4/3]" },
  { src: "/photos/site-21.jpg", cat: "Plots", alt: "Open plots with newly planted saplings", ratio: "aspect-[4/3]" },
  { src: "/photos/site-22.jpg", cat: "Plots", alt: "Plots bounded by concrete kerbs with plantation", ratio: "aspect-[4/3]" },
  { src: "/photos/site-23.jpg", cat: "Plots", alt: "Plots bounded by concrete kerbs with plantation", ratio: "aspect-[4/3]" },
];
