import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import skylineImg from "@/assets/vancouver-skyline.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { areas } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import { pageMeta } from "@/lib/seo-meta";
import { areaCopy, pageCopy } from "@/lib/content";
import { areaSlug } from "@/lib/urls";

export const Route = createFileRoute("/service-areas/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: pageMeta.areas.title,
      description: pageMeta.areas.description,
      path: "/service-areas",
      crumbs: [{ name: "Service Areas", path: "/service-areas" }],
    }),
  component: ServiceAreas,
});

function ServiceAreas() {
  return (
    <>
      <PageHero
        title={pageCopy.areas.h1}
        text={pageCopy.areas.body[0]!}
        image={skylineImg}
        imageAlt={pageCopy.areas.h1}
        crumb={[{ label: "Service Areas" }]}
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => {
            const h1 = areaCopy[a.slug]!.h1;
            return (
              <Reveal key={a.slug} delay={(i % 3) * 90} className="h-full">
                <Link
                  to="/$slug"
                  params={{ slug: areaSlug(a.slug) }}
                  className="card-luxe group flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-primary/50"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={a.image} alt={h1} loading="lazy" decoding="async" width={1600} height={1072} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 p-6">
                    <h3 className="text-lg font-semibold">{h1}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-primary-glow" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
