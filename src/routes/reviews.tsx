import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Star } from "lucide-react";
import healthImg from "@/assets/healthcare-clinic-vinyl-flooring.webp";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import { business, reviews } from "@/lib/site";
import { googleProfileQuery } from "@/lib/google-profile";
import { altFor } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      title: "Customer Reviews | Commercial Flooring Contractor Vancouver, BC | Ironclad",
      description:
        "Read Google reviews of Ironclad Commercial Floors, a Vancouver commercial flooring contractor for offices, clinics, restaurants, warehouses and strata buildings.",
      path: "/reviews",
      crumbs: [{ name: "Reviews", path: "/reviews" }],
    }),
  component: ReviewsPage,
});

function Stars({ n }: { n: number }) {
  return (
    <span className="flex text-primary-glow" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  );
}

function ReviewsPage() {
  const { data } = useQuery(googleProfileQuery);
  const rating = data?.rating ?? null;
  const count = data?.reviewCount ?? null;
  const writeUrl = data?.mapsUri ?? business.gmb;

  return (
    <>
      <PageHero
        eyebrow="Customer Reviews"
        title={<>Commercial Flooring Reviews in <span className="text-gradient">Vancouver, BC</span></>}
        text="What facility managers, contractors, property managers and business owners say about Ironclad Commercial Floors on Google."
        image={healthImg}
        imageAlt={altFor(healthImg, "Customer reviews of Ironclad Commercial Floors, Vancouver BC")}
        crumb={[{ label: "Reviews" }]}
      />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              {rating !== null ? (
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold">{rating.toFixed(1)}</span>
                  <div>
                    <Stars n={Math.round(rating)} />
                    <p className="mt-1 text-sm text-muted-foreground">
                      {count !== null ? `${count} Google reviews` : "Google reviews"}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Verified customer feedback from our Google Business Profile.</p>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero" className="h-11 px-6">
                <a href={writeUrl} target="_blank" rel="noopener noreferrer">
                  Read all reviews on Google <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="glass" className="h-11 px-6">
                <a href={business.gmb} target="_blank" rel="noopener noreferrer">
                  Leave a review <ArrowUpRight />
                </a>
              </Button>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <li key={`${r.name}-${i}`}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <figure className="card-luxe flex h-full flex-col rounded-xl p-6">
                    <Stars n={r.rating} />
                    <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/90">“{r.text}”</blockquote>
                    <figcaption className="mt-5 border-t border-border pt-4">
                      <span className="block text-sm font-semibold">{r.name}</span>
                      {(r.role || r.date) && (
                        <span className="block text-xs text-muted-foreground">{[r.role, r.date].filter(Boolean).join(" · ")}</span>
                      )}
                    </figcaption>
                    {r.ownerReply && (
                      <p className="mt-4 rounded-lg bg-surface p-3 text-xs leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground">Response from Ironclad: </span>
                        {r.ownerReply}
                      </p>
                    )}
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
