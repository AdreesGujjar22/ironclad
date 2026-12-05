import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Clock, Layers, MapPin, Phone, ShieldCheck, Star } from "lucide-react";
import heroImg from "@/assets/hero-lobby.jpg";
import crewImg from "@/assets/about-crew.jpg";
import healthImg from "@/assets/gallery-healthcare.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { HeroQuoteForm } from "@/components/site/HeroQuoteForm";
import { LinkedText } from "@/components/site/LinkedText";
import { business, categories, reviews, servicesIn, areas } from "@/lib/site";
import { googleProfileQuery } from "@/lib/google-profile";
import { faqLd, pageHead } from "@/lib/seo";
import { homeMeta } from "@/lib/seo-meta";
import { homeFaqs as faqs } from "@/lib/seo-content";
import { areaSlug, serviceSlug } from "@/lib/urls";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: homeMeta.title,
      description: homeMeta.description,
      path: "/",
      jsonLd: [faqLd(faqs)],
    }),
  component: Home,
});

const wrap = "mx-auto max-w-7xl px-6";
const inlineLink = "font-semibold text-primary-glow underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Testimonial />
      <About />
      <Reviews />
      <Faqs />
      <Areas />
      <ContactBand />
    </>
  );
}

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="flex text-primary-glow" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </span>
  );
}

function Hero() {
  const { data } = useQuery(googleProfileQuery);
  const rating = data?.rating ?? null;
  const trust = [
    { icon: Clock, text: "24/7 crew availability" },
    { icon: Layers, text: "Subfloor-first installs" },
    { icon: ShieldCheck, text: "Licensed & insured" },
  ];
  return (
    <section className="bg-[radial-gradient(ellipse_at_top_right,oklch(0.92_0.06_255),transparent_55%),linear-gradient(to_bottom,oklch(0.97_0.025_255),oklch(0.998_0.002_262))] pb-16 pt-36 md:pt-44 lg:pb-24">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12`}>
        <div className="lg:col-span-5 lg:pr-20">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-current text-primary-glow" />
            {rating !== null ? `Rated ${rating.toFixed(1)} on Google` : "Trusted across Metro Vancouver"}
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] md:text-5xl lg:text-[2.6rem]">
            Commercial Flooring Experts in <span className="text-gradient">Vancouver, BC</span>
          </h1>
          <p className="mt-5 max-w-[26rem] text-base leading-relaxed text-muted-foreground">
            Heavy-duty epoxy, vinyl, carpet and tile for offices, clinics, schools and warehouses — installed after hours, built on a properly prepared subfloor.
          </p>
          <ul className="mt-7 space-y-3">
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm font-semibold">
                <Icon className="h-5 w-5 text-primary" /> {text}
              </li>
            ))}
          </ul>
          <Button asChild variant="glass" className="mt-8 h-12 px-6">
            <Link to="/services">Explore our services <ArrowRight /></Link>
          </Button>
        </div>

        <div className="relative lg:col-span-7">
          <img
            src={heroImg}
            alt="Commercial lobby floor installed by Ironclad Commercial Floors in Vancouver, BC"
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

function Services() {
  return (
    <section className="bg-background py-20">
      <div className={wrap}>
        <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Our Services</p>
            <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">Commercial Flooring Services in Vancouver</h2>
          </div>
          <Button asChild variant="glass" className="h-11 px-6">
            <Link to="/services">View all services <ArrowRight /></Link>
          </Button>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal key={c.key} delay={(i % 2) * 80}>
              <Link to="/services" hash={c.key} className="card-luxe group block overflow-hidden rounded-xl">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.name} commercial flooring in Vancouver, BC`}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1072}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <h3 className="font-semibold">{c.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{servicesIn(c.key).length} services</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-primary-glow transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Replacing or fixing a floor? See our{" "}
          <Link to="/$slug" params={{ slug: serviceSlug("commercial-flooring-installation") }} className={inlineLink}>installation</Link>{" "}
          and{" "}
          <Link to="/$slug" params={{ slug: serviceSlug("commercial-flooring-repair") }} className={inlineLink}>repair</Link>{" "}
          services.
        </p>
      </div>
    </section>
  );
}

function Testimonial() {
  const r = reviews[0];
  if (!r) return null;
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <Reveal>
          <figure className="mx-auto max-w-lg text-center lg:text-left">
            <div className="flex justify-center lg:justify-start"><Stars n={r.rating} /></div>
            <blockquote className="mt-5 text-xl font-medium leading-relaxed md:text-2xl">“{r.text}”</blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {r.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold">{r.name}</span>
                <span className="block text-xs text-muted-foreground">{r.role}</span>
              </span>
            </figcaption>
            <Button asChild variant="glass" className="mt-8 h-11 px-6">
              <a href={business.gmb} target="_blank" rel="noreferrer">Read more reviews <ArrowUpRight /></a>
            </Button>
          </figure>
        </Reveal>
        <img
          src={healthImg}
          alt="Healthcare flooring installed by Ironclad in a Vancouver clinic"
          loading="lazy"
          decoding="async"
          width={1600}
          height={1072}
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-background py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <img
          src={crewImg}
          alt="Ironclad Commercial Floors crew installing plank flooring in Vancouver, BC"
          loading="lazy"
          decoding="async"
          width={1600}
          height={1072}
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <Reveal>
          <p className="eyebrow mb-3">Commercial · Institutional · Industrial</p>
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">Flooring Solutions for Any Commercial Project</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Commercial floors fail from the bottom up, so every project starts below the surface: moisture testing, grinding and levelling before a single tile, plank or base goes down. Our crews handle{" "}
            <Link to="/$slug" params={{ slug: serviceSlug("commercial-flooring-installation") }} className={inlineLink}>installation</Link>,{" "}
            <Link to="/$slug" params={{ slug: serviceSlug("commercial-flooring-repair") }} className={inlineLink}>repair</Link> and{" "}
            <Link to="/$slug" params={{ slug: serviceSlug("commercial-floor-replacement") }} className={inlineLink}>full replacement</Link>{" "}
            in phases, with night and weekend schedules that keep your doors open.
          </p>
          <Button asChild variant="hero" className="mt-7 h-12 px-7">
            <Link to="/about">About Ironclad <ArrowUpRight /></Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const items = reviews.slice(1);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="border-t border-border bg-surface py-20">
      <div className={wrap}>
        <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-3">Customer Reviews</p>
            <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">What Metro Vancouver Clients Say</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className="glass flex h-11 w-11 items-center justify-center rounded-full hover:border-primary/60"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className="glass flex h-11 w-11 items-center justify-center rounded-full hover:border-primary/60"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </Reveal>
        <div ref={track} className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((r) => (
            <figure key={r.name} className="card-luxe flex shrink-0 basis-[85%] snap-start flex-col rounded-xl p-6 md:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.84rem)]">
              <Stars n={r.rating} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/90">“{r.text}”</blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <span className="block text-sm font-semibold">{r.name}</span>
                <span className="block text-xs text-muted-foreground">{r.role}</span>
              </figcaption>
            </figure>
          ))}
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
          <p className="eyebrow mb-3">FAQs</p>
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">Frequently Asked Questions</h2>
        </Reveal>
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="card-luxe rounded-xl border px-5">
              <AccordionTrigger className="py-4 text-left text-[15px] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                <LinkedText text={f.a} exclude="/" cta={{ label: "Request a free commercial flooring quote in Vancouver", to: "/contact" }} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Areas() {
  const points = [
    { title: "On-site consultations", text: "Free measurements and written estimates at your facility." },
    { title: "Crews on call 24/7", text: "Day, night and weekend installs around your operating hours." },
    { title: "Metro-wide coverage", text: `Based in Vancouver, serving ${areas.length} communities across the region.` },
  ];
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <Reveal>
          <p className="eyebrow mb-3">Local Service Areas</p>
          <h2 className="text-3xl font-semibold leading-[1.15] md:text-4xl">Serving Metro Vancouver Businesses</h2>
          <ul className="mt-6 space-y-4">
            {points.map((p) => (
              <li key={p.title} className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">{p.title}.</span> {p.text}
              </li>
            ))}
          </ul>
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

function ContactBand() {
  return (
    <section className="bg-background py-20">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl font-bold leading-[1.15] md:text-4xl">Ready to get started? Let's talk about your project.</h2>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Free on-site estimates</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Day, night &amp; weekend crews</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> One crew, one schedule, one warranty</li>
          </ul>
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
