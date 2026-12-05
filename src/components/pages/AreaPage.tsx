import type { Area } from "@/lib/site";
import { areaCopy } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

/** Service-area page: H1 and body copy from the SEO document, then the estimate call-to-action. */
export function AreaPage({ a }: { a: Area }) {
  const copy = areaCopy[a.slug]!;
  return (
    <>
      <PageHero
        title={copy.h1}
        text={copy.body[0]!}
        image={a.image}
        imageAlt={copy.h1}
        crumb={[{ label: "Service Areas", to: "/service-areas" }, { label: a.name }]}
      />
      <CtaBand />
    </>
  );
}
