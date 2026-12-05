import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** Compact inner-page hero: text on the left, one image on the right. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  crumb,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  image: string;
  imageAlt: string;
  crumb: { label: string; to?: string }[];
}) {
  return (
    <section className="border-b border-border bg-surface pb-14 pt-36 md:pb-20 md:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            <Link to="/" className="hover:text-primary-glow">Home</Link>
            {crumb.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <ChevronRight className="h-3 w-3" />
                {c.to ? <Link to={c.to} className="hover:text-primary-glow">{c.label}</Link> : <span className="text-primary-glow">{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="text-3xl font-bold leading-[1.12] md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{text}</p>
        </Reveal>
        <img
          src={image}
          alt={imageAlt}
          width={1600}
          height={1072}
          fetchPriority="high"
          decoding="async"
          className="aspect-[16/10] w-full rounded-2xl border border-border object-cover"
        />
      </div>
    </section>
  );
}
