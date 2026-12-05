import type { Service } from "@/lib/site";
import { serviceCopy } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

/** Service page: H1 and body copy from the SEO document, then the estimate call-to-action. */
export function ServicePage({ s }: { s: Service }) {
  const copy = serviceCopy[s.slug]!;
  return (
    <>
      <PageHero
        title={copy.h1}
        text={copy.body[0]!}
        image={s.image}
        imageAlt={copy.h1}
        crumb={[{ label: "Services", to: "/services" }, { label: s.name }]}
      />
      <CtaBand />
    </>
  );
}
