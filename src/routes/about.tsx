import { createFileRoute } from "@tanstack/react-router";
import crewImg from "@/assets/about-crew.jpg";
import lobbyImg from "@/assets/hero-lobby.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { pageHead } from "@/lib/seo";
import { pageMeta } from "@/lib/seo-meta";
import { pageCopy } from "@/lib/content";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: pageMeta.about.title,
      description: pageMeta.about.description,
      path: "/about",
      crumbs: [{ name: "About Us", path: "/about" }],
    }),
  component: About,
});

function About() {
  const { about } = pageCopy;
  return (
    <>
      <PageHero
        title={about.h1}
        text={about.body[0]!}
        image={lobbyImg}
        imageAlt={about.h1}
        crumb={[{ label: "About Us" }]}
      />
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">{about.installers.heading}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{about.installers.text}</p>
          </Reveal>
          <Reveal dir="right">
            <img src={crewImg} alt={about.installers.heading} loading="lazy" decoding="async" width={1600} height={1072} className="w-full rounded-3xl object-cover shadow-deep" />
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
