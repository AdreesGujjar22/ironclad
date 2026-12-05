import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { getCategory, type Service } from "@/lib/site";
import { serviceSlug } from "@/lib/urls";
import { altFor } from "@/lib/images";

export function ServiceCard({ service }: { service: Service; index: number }) {
  return (
    <Link
      to="/$slug"
      params={{ slug: serviceSlug(service.slug) }}
      className="card-luxe group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={altFor(service.image, `${service.name} in Vancouver, BC`)}
          loading="lazy"
          width={1600}
          height={1072}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{getCategory(service.category).name}</p>
        <h3 className="mt-2 text-lg font-semibold">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow">
          Learn more <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
