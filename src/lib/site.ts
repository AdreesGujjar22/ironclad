export { services, categories, getService, getCategory, servicesIn } from "./services";
export type { Service, Category, CategoryKey } from "./services";
export { areas, getArea } from "./areas";
export type { Area } from "./areas";

/** Public site origin used for canonical, og:url, sitemap and schema. Change here when the custom domain goes live. */
export const SITE_URL = "https://ironclad-surface-studio.lovable.app";

export const business = {
  name: "Ironclad Commercial Floors",
  phone: "(604) 540-3999",
  phoneHref: "tel:+16045403999",
  whatsapp: "https://wa.me/16045403999",
  email: "info@ironcladcommercialfloors.ca",
  address: "783 E 60th Ave, Vancouver, BC V5X 2A5, Canada",
  addressLines: ["783 E 60th Ave", "Vancouver, BC V5X 2A5", "Canada"],
  hours: "Open 24 Hours",
  hoursDetail: "Day, night & weekend crews available",
  gmb: "https://maps.app.goo.gl/RvWaqdfoddTgzFLZA",
  /** Google Place ID / CID of the Business Profile. Paste it here to add it to the schema as the profile identifier. */
  googlePlaceId: "",
  mapEmbed:
    "https://www.google.com/maps?q=Ironclad+Commercial+Floors,+783+E+60th+Ave,+Vancouver,+BC+V5X+2A5,+Canada&hl=en&z=15&output=embed",
  tagline:
    "Heavy-duty commercial, institutional and industrial flooring, engineered from the subfloor up.",
};

import gmbReviews from "@/data/gmb-reviews.json";

export type Review = {
  name: string;
  /** Optional job title / company line. */
  role?: string;
  rating: number;
  /** Date shown on Google, e.g. "2 months ago" or "2026-10-14". */
  date?: string;
  /** "gmb" = copied word-for-word from the Google Business Profile; "site" = existing on-site text not yet matched to a GMB review. */
  source: "gmb" | "site";
  text: string;
  /** Owner response from the Google listing, if any. */
  ownerReply?: string;
};

/** Single source for every review on the site. Edit `src/data/gmb-reviews.json`. */
export const reviews: Review[] = gmbReviews as Review[];

export const faqs = [
  { q: "Do you work after hours or on weekends?", a: "Yes. Our crews run day, night and weekend shifts so your business, school or clinic can stay open while we work." },
  { q: "Which flooring is best for my facility?", a: "It depends on traffic, chemicals, moisture, acoustics, maintenance budget and look. We walk your space and recommend the right system — epoxy, polished concrete, luxury vinyl, sheet vinyl, rubber, carpet or tile." },
  { q: "Do you prepare the subfloor?", a: "Always. Moisture testing, grinding, patching and self-levelling are part of every proposal, because a floor is only as good as what is underneath it." },
  { q: "How quickly can you start?", a: "Most site visits are booked within a few days. Start dates depend on material lead times and your schedule — we will give you a clear timeline with your quote." },
  { q: "Which areas do you serve?", a: "We are based in Vancouver and cover Vancouver, Delta, Surrey, Burnaby, Langley, Richmond, Coquitlam, Port Moody, White Rock, Maple Ridge, Bowen Island, Pitt Meadows, Port Coquitlam, New Westminster, North Vancouver, Tsawwassen, Cloverdale, Walnut Grove and North Delta." },
  { q: "Are estimates free?", a: "Yes. On-site measurements and written estimates are free, with no obligation." },
];

export const whyChoose = [
  { icon: "ShieldCheck", title: "Fully licensed & insured", text: "Commercial liability and WorkSafeBC coverage on every crew, every site." },
  { icon: "Clock", title: "Around-the-clock scheduling", text: "Night, weekend and phased installs that keep your doors open." },
  { icon: "Layers", title: "Subfloor-first approach", text: "We test, grind and level before we lay — so floors stay flat and bonded." },
  { icon: "Ruler", title: "Precision craftsmanship", text: "Tight seams, true patterns and hand-formed corners you can see." },
  { icon: "BadgeDollarSign", title: "Clear, honest quotes", text: "Itemized pricing with no surprises once the work begins." },
  { icon: "Sparkles", title: "Spotless handover", text: "We clean up, protect your new floor and walk the site with you." },
];

export const stats = [
  { value: 24, suffix: "/7", label: "Crew availability" },
  { value: 24, suffix: "", label: "Flooring services" },
  { value: 19, suffix: "", label: "Communities served" },
  { value: 100, suffix: "%", label: "Prepared subfloors" },
];


export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Blogs" },
  { to: "/contact", label: "Contact Us" },
] as const;
