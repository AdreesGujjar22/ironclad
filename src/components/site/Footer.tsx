import { Link } from "@tanstack/react-router";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { areas, business, categories } from "@/lib/site";
import { areaSlug } from "@/lib/urls";

const linkCls = "text-muted-foreground transition-colors hover:text-primary-glow";
const headCls = "mb-4 text-xs font-bold uppercase tracking-[0.16em] text-primary-glow";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img src="/ironclad-logo.png" alt={`${business.name} logo`} className="h-12 w-auto [filter:hue-rotate(105deg)]" width={1729} height={370} loading="lazy" decoding="async" />
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={business.phoneHref} className={linkCls}>{business.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${business.email}`} className={`break-all ${linkCls}`}>{business.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="text-muted-foreground">{business.address}</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="text-muted-foreground">{business.hours}</span></li>
            <li className="flex gap-3"><ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={business.gmb} target="_blank" rel="noopener noreferrer" className={linkCls}>Google Business Profile</a></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className={headCls}>Company</p>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/service-areas", label: "Service Areas" },
              { to: "/blog", label: "Blogs" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className={headCls}>Services</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/services" className={linkCls}>All Services</Link></li>
            {categories.map((c) => (
              <li key={c.key}><Link to="/services" hash={c.key} className={linkCls}>{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className={headCls}>Service Areas</p>
          <ul className="space-y-3 text-sm">
            {areas.slice(0, 5).map((a) => (
              <li key={a.slug}><Link to="/$slug" params={{ slug: areaSlug(a.slug) }} className={linkCls}>{a.slug === "vancouver" ? "South Vancouver" : a.name}</Link></li>
            ))}
            <li><Link to="/service-areas" className={linkCls}>All {areas.length} areas</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs text-muted-foreground">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
