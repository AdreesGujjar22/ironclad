import { business } from "@/lib/site";

export function GmbSection() {
  return (
    <section className="px-6 pb-20" aria-label="Google Business Profile location">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border">
        <iframe
          title="Google Maps: IRONCLAD COMMERCIAL FLOORS, 783 E 60th Ave, Vancouver, BC"
          src={business.mapEmbed}
          className="block h-[420px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
