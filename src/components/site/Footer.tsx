import { Link } from "@tanstack/react-router";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { areas, business, categories } from "@/lib/site";
import { areaSlug } from "@/lib/urls";
import metroLogo from "@/assets/metro-valley-digital-logo.webp";

const linkCls = "text-white/70 transition-colors hover:text-primary";
const headCls = "mb-4 text-xs font-bold uppercase tracking-[0.16em] text-primary";

export function Footer() {
  return (
    <footer className="bg-[oklch(0.25_0.07_258)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-block rounded-xl bg-white p-2"><img src="/ironclad-logo.webp" alt={`${business.name} logo`} className="h-20 w-auto" width={360} height={422} loading="lazy" decoding="async" /></span>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={business.phoneHref} className={linkCls}>{business.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${business.email}`} className={`break-all ${linkCls}`}>{business.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="text-white/70">{business.address}</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="text-white/70">{business.hours}</span></li>
            <li className="flex gap-3"><ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={business.gmb} target="_blank" rel="noopener noreferrer" className={linkCls}>Google Business Profile</a></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className={headCls}>Company</p>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/service-areas", label: "Service Areas" },
              { to: "/reviews", label: "Reviews" },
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

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/60">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </div>
      <div className="border-t border-white/10 bg-black/25">
        <a
          href="http://metrovalleydigital.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto flex w-fit items-center justify-center gap-3 px-6 py-4 text-sm text-white/80 transition-colors hover:text-white"
        >
          <span>Powered by</span>
          <img src={metroLogo} alt="Metro Valley Digital logo" width={180} height={228} loading="lazy" decoding="async" className="h-8 w-auto" />
          <span>Metro Valley Digital</span>
        </a>
      </div>
    </footer>
  );
}
