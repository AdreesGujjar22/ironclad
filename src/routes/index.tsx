import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/hero-lobby.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { HeroQuoteForm } from "@/components/site/HeroQuoteForm";
import { business, areas } from "@/lib/site";
import { faqLd, pageHead } from "@/lib/seo";
import { homeMeta } from "@/lib/seo-meta";
import { areaSlug, serviceSlug } from "@/lib/urls";
import { homeFaqs, homeSection, whyChoose } from "@/lib/content";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: homeMeta.title,
      description: homeMeta.description,
      path: "/",
      jsonLd: [faqLd(homeFaqs)],
    }),
  component: Home,
});

const wrap = "mx-auto max-w-7xl px-6";

/** Home page copy comes from the SEO document, in document order (see homeSection in content.ts). */
function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Offers />
      <WhyChoose />
      <Areas />
      <Faqs />
      <ContactBand />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_top_right,oklch(0.95_0.07_90),transparent_55%),linear-gradient(to_bottom,oklch(0.985_0.02_90),oklch(0.998_0.002_250))] pb-16 pt-36 md:pt-44 lg:pb-24">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12`}>
        <div className="lg:col-span-5 lg:pr-20">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-5xl lg:text-[2.6rem]">{homeSection(0).heading}</h1>
          <p className="mt-5 max-w-[26rem] text-base leading-relaxed text-muted-foreground">{homeSection(0).body[0]}</p>
          <Button asChild variant="glass" className="mt-8 h-12 px-6">
            <Link to="/services">Explore our services <ArrowRight /></Link>
          </Button>
        </div>

        <div className="relative lg:col-span-7">
          <img
            src={heroImg}
            alt={homeSection(0).heading}
            width={1600}
            height={1072}
            fetchPriority="high"
            decoding="async"
            className="h-[22rem] w-full rounded-2xl object-cover md:h-[30rem] lg:h-[34rem]"
          />
          <div className="mt-6 lg:absolute lg:-left-16 lg:top-1/2 lg:mt-0 lg:w-[22rem] lg:-translate-y-1/2">
            <HeroQuoteForm variant="card" idPrefix="hq" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="bg-background py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        {[1, 2].map((i) => (
          <Reveal key={i}>
            <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">{homeSection(i).heading}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{homeSection(i).body[0]}</p>
            {i === 2 && (
              <Button asChild variant="glass" className="mt-6 h-11 px-6">
                <Link to="/services">View all services <ArrowRight /></Link>
              </Button>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Offers() {
  const items = [
    { i: 3, slug: "commercial-flooring-installation" },
    { i: 4, slug: "commercial-flooring-repair" },
    { i: 5, slug: "commercial-floor-replacement" },
    { i: 6, slug: null },
  ];
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
        {items.map(({ i, slug }) => (
          <Reveal key={i}>
            <h2 className="text-2xl font-semibold leading-snug">
              {slug ? <Link to="/$slug" params={{ slug: serviceSlug(slug) }} className="hover:text-primary-glow">{homeSection(i).heading}</Link> : homeSection(i).heading}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{homeSection(i).body[0]}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-background py-20">
      <div className={wrap}>
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">{homeSection(7).heading}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{homeSection(7).body[0]}</p>
          <ul className="mt-6 space-y-3">
            {whyChoose.map((p) => (
              <li key={p.title} className="leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">{p.title}:</span> {p.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <Reveal>
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">{homeSection(8).heading}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{homeSection(8).body[0]}</p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  to="/$slug"
                  params={{ slug: areaSlug(a.slug) }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/60 hover:text-primary-glow"
                >
                  <MapPin className="h-3 w-3 text-primary" /> {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Google Maps: IRONCLAD COMMERCIAL FLOORS, 783 E 60th Ave, Vancouver, BC"
            src={business.mapEmbed}
            className="block h-[24rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function Faqs() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">{homeSection(9).heading}</h2>
        </Reveal>
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {homeFaqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="card-luxe rounded-xl border px-5">
              <AccordionTrigger className="py-4 text-left text-[15px] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="border-t border-border bg-surface py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl font-bold leading-[1.15] md:text-4xl">{homeSection(10).heading}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{homeSection(10).body[0]}</p>
          <a href={business.phoneHref} className="mt-7 inline-flex items-center gap-3 text-sm font-semibold hover:text-primary-glow">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40"><Phone className="h-4 w-4 text-primary" /></span>
            {business.phone}
          </a>
        </Reveal>
        <div className="card-luxe rounded-2xl p-6 md:p-8 lg:col-span-7">
          <HeroQuoteForm variant="plain" idPrefix="cb" />
        </div>
      </div>
    </section>
  );
}
