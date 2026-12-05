import { createFileRoute } from "@tanstack/react-router";
import epoxyImg from "@/assets/service-epoxy.jpg";
import { categories, services, servicesIn } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import { pageMeta } from "@/lib/seo-meta";
import { pageCopy } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/services/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: pageMeta.services.title,
      description: pageMeta.services.description,
      path: "/services",
      crumbs: [{ name: "Services", path: "/services" }],
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        title={pageCopy.services.h1}
        text={pageCopy.services.body[0]!}
        image={epoxyImg}
        imageAlt={pageCopy.services.h1}
        crumb={[{ label: "Services" }]}
      />

      {categories.map((c, ci) => (
        <section key={c.key} id={c.key} className={ci % 2 ? "scroll-mt-36 bg-surface px-6 py-16" : "scroll-mt-36 px-6 py-16"}>
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-semibold md:text-3xl">{c.name}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesIn(c.key).map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 90} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
