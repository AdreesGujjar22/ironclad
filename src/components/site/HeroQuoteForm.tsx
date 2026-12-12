import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { business, categories, servicesIn } from "@/lib/site";
import { quickQuoteSchema, sendInquiry } from "@/lib/contact";
import { cn } from "@/lib/utils";

const fieldCls = "h-12 rounded-full border-black/15 bg-white px-5 text-paper-foreground placeholder:text-paper-muted focus-visible:ring-blue-600";

/**
 * Compact free-quote form.
 * - "card": light card with stacked fields (home hero).
 * - "plain": no card, two columns on a dark section (bottom of home page).
 */
export function HeroQuoteForm({ variant = "card", idPrefix = "hq" }: { variant?: "card" | "plain"; idPrefix?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const card = variant === "card";
  const labelCls = cn("mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em]", card ? "text-blue-800" : "text-primary-glow");
  const noteCls = card ? "text-paper-muted" : "text-muted-foreground";
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = quickQuoteSchema.safeParse({ service: "", ...Object.fromEntries(new FormData(form)) });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        const k = String(i.path[0]);
        if (!next[k]) next[k] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      await sendInquiry("Free Quote", parsed.data);
      form.reset();
      toast.success("Request sent successfully.");
    } catch {
      toast.error("Could not send your request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const id = (n: string) => `${idPrefix}-${n}`;

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className={cn(card && "card-paper rounded-2xl p-6")}
      aria-labelledby={card ? id("title") : undefined}
      aria-label={card ? undefined : "Request a free quote"}
    >
      {card && (
        <h2 id={id("title")} className="text-xl font-bold text-paper-foreground">
          Reach out for a <span className="text-blue-700">free quote!</span>
        </h2>
      )}
      <div className={cn("grid gap-4", card ? "mt-5" : "sm:grid-cols-2")}>
        <div>
          <label htmlFor={id("name")} className={labelCls}>Name</label>
          <Input id={id("name")} name="name" autoComplete="name" placeholder="Your name" maxLength={100} className={fieldCls} />
          {errors["name"] && <p className="mt-1.5 text-xs text-destructive">{errors["name"]}</p>}
        </div>
        <div>
          <label htmlFor={id("phone")} className={labelCls}>Phone</label>
          <Input id={id("phone")} name="phone" type="tel" autoComplete="tel" placeholder="(604) 555-0123" maxLength={30} className={fieldCls} />
          {errors["phone"] && <p className="mt-1.5 text-xs text-destructive">{errors["phone"]}</p>}
        </div>
        <div>
          <label htmlFor={id("email")} className={labelCls}>Email</label>
          <Input id={id("email")} name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={255} className={fieldCls} />
          {errors["email"] && <p className="mt-1.5 text-xs text-destructive">{errors["email"]}</p>}
        </div>
        <div>
          <label htmlFor={id("service")} className={labelCls}>Service type</label>
          <select
            id={id("service")}
            name="service"
            defaultValue=""
            className="h-12 w-full cursor-pointer rounded-full border border-black/15 bg-white px-5 text-sm text-paper-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
          >
            <option value="" disabled>Select service type</option>
            {categories.map((c) => (
              <optgroup key={c.key} label={c.name}>
                {servicesIn(c.key).map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
              </optgroup>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {errors["service"] && <p className="mt-1.5 text-xs text-destructive">{errors["service"]}</p>}
        </div>
      </div>
      <Button type="submit" variant="hero" className="mt-5 h-12 w-full" disabled={sending}>
        {sending ? "Sending..." : "Get my free quote"} <ArrowUpRight />
      </Button>
      <p className={cn("mt-3 text-xs leading-relaxed", noteCls)}>
        By submitting, you agree {business.name} may contact you by phone, text or email about your request.
      </p>
    </form>
  );
}
