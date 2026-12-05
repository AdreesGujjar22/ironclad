// Per-page SEO (meta title, meta description, H1), read from the content file.
import { areaCopy, pageCopy, serviceCopy } from "./content";

export const BRAND = "Ironclad Commercial Floors";

const meta = ({ title, description, h1 }: { title: string; description: string; h1: string }) => ({ title, description, h1 });

export const homeMeta = meta(pageCopy.home);

export const pageMeta = {
  about: meta(pageCopy.about),
  contact: meta(pageCopy.contact),
  services: meta(pageCopy.services),
  areas: meta(pageCopy.areas),
  blog: meta(pageCopy.blog),
};

export const serviceSeo = (slug: string) => {
  const c = serviceCopy[slug];
  return c && meta(c);
};
export const areaSeo = (slug: string) => {
  const c = areaCopy[slug];
  return c && meta(c);
};

/** Keyword-led sentence shown under the H1 of each service page. */
export const serviceHero = (name: string, short: string) =>
  `Ironclad Commercial Floors provides ${name.replace(/^Commercial /, "commercial ")} in Vancouver, BC and across Metro Vancouver. ${short}`;
