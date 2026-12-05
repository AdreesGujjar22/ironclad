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
  gmb: "https://maps.app.goo.gl/RvWaqdfoddTgzFLZA",
  /** Google Place ID / CID of the Business Profile. Paste it here to add it to the schema as the profile identifier. */
  googlePlaceId: "",
  mapEmbed:
    "https://www.google.com/maps?q=Ironclad+Commercial+Floors,+783+E+60th+Ave,+Vancouver,+BC+V5X+2A5,+Canada&hl=en&z=15&output=embed",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/blog", label: "Blogs" },
  { to: "/contact", label: "Contact Us" },
] as const;
