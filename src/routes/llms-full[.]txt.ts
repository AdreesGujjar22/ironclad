import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL, areas, business, categories, faqs, reviews, services } from "@/lib/site";
import { areaUrl, serviceUrl } from "@/lib/urls";
import { blogPosts } from "@/lib/blog";

const abs = (path: string) => `${SITE_URL}${path}`;

/** Full plain-text knowledge file for LLM crawlers, generated from the same data the pages use. */
export function buildLlmsFull(): string {
  const out: string[] = [];
  out.push(`# ${business.name} — full site content`);
  out.push("");
  out.push(`> ${business.tagline} Commercial flooring contractor in Vancouver, BC serving Metro Vancouver. Free on-site estimates; ${business.hours.toLowerCase()}.`);
  out.push("");
  out.push("## Business details");
  out.push(`- Name: ${business.name}`);
  out.push(`- Address: ${business.address}`);
  out.push(`- Phone: ${business.phone}`);
  out.push(`- Email: ${business.email}`);
  out.push(`- Hours: ${business.hours} (${business.hoursDetail})`);
  out.push(`- Google Business Profile: ${business.gmb}`);
  out.push(`- Website: ${SITE_URL}`);
  out.push("");
  out.push("## Pages");
  for (const [label, path] of [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Service Areas", "/service-areas"], ["Customer Reviews", "/reviews"], ["Blog", "/blog"], ["Contact", "/contact"]] as const) {
    out.push(`- [${label}](${abs(path === "/" ? "" : path)}${path === "/" ? "/" : ""})`);
  }
  out.push("");
  out.push("## Services");
  for (const c of categories) {
    out.push("");
    out.push(`### ${c.name}`);
    out.push(c.blurb);
    for (const s of services.filter((x) => x.category === c.key)) {
      out.push("");
      out.push(`#### ${s.name} in Vancouver, BC`);
      out.push(`URL: ${abs(serviceUrl(s.slug))}`);
      out.push(s.intro);
      if (s.idealFor.length) out.push(`Ideal for: ${s.idealFor.join(", ")}.`);
      if (s.specs.length) out.push(`Specs: ${s.specs.map((x) => `${x.label}: ${x.value}`).join("; ")}.`);
      for (const f of s.faqs) out.push(`Q: ${f.q}\nA: ${f.a}`);
    }
  }
  out.push("");
  out.push("## Service areas");
  for (const a of areas) {
    out.push("");
    out.push(`### Commercial flooring in ${a.name}, BC`);
    out.push(`URL: ${abs(areaUrl(a.slug))}`);
    out.push(a.intro);
    if (a.buildingTypes.length) out.push(`Building types: ${a.buildingTypes.join(", ")}.`);
    for (const f of a.faqs) out.push(`Q: ${f.q}\nA: ${f.a}`);
  }
  out.push("");
  out.push("## Frequently asked questions");
  for (const f of faqs) out.push(`Q: ${f.q}\nA: ${f.a}`);
  out.push("");
  out.push("## Customer reviews");
  for (const r of reviews) out.push(`- ${r.rating}/5 — ${r.name}${r.role ? ` (${r.role})` : ""}: ${r.text}`);
  if (blogPosts.length) {
    out.push("");
    out.push("## Blog");
    for (const p of blogPosts) out.push(`- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.description}`);
  }
  out.push("");
  out.push(`Sitemap: ${abs("/sitemap.xml")}`);
  return out.join("\n") + "\n";
}

export const Route = createFileRoute("/llms-full.txt")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () =>
        new Response(buildLlmsFull(), {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        }),
    },
  },
});
