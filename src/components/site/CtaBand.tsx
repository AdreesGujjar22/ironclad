import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/site";
import { Reveal } from "./Reveal";

export function CtaBand({
  title = <>Ready for a floor that <span className="text-gradient">outlasts the lease?</span></>,
  text = "Tell us about your space — we'll measure, test the substrate and send a clear, itemized quote.",
}: {
  title?: React.ReactNode;
  text?: string;
} = {}) {
  return (
    <section className="px-6 py-16">
      <Reveal className="card-luxe mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl px-8 py-12 md:flex-row md:items-center md:px-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
          <p className="mt-3 text-muted-foreground">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="hero" className="h-12 px-7">
            <Link to="/contact">Get a Free Quote <ArrowUpRight /></Link>
          </Button>
          <Button asChild variant="glass" className="h-12 px-6">
            <a href={business.phoneHref}><Phone /> {business.phone}</a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
