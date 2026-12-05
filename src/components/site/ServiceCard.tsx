import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/site";
import { serviceCopy } from "@/lib/content";
import { serviceSlug } from "@/lib/urls";

export function ServiceCard({ service }: { service: Service }) {
  const h1 = serviceCopy[service.slug]?.h1 ?? service.name;
  return (
    <Link
      to="/$slug"
      params={{ slug: serviceSlug(service.slug) }}
      className="card-luxe group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={h1}
          loading="lazy"
          width={1600}
          height={1072}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 p-5">
        <h3 className="text-lg font-semibold">{h1}</h3>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-primary-glow" />
      </div>
    </Link>
  );
}
