import { business } from "@/lib/site";

/** Official Google wordmark colours. */
const letters: [string, string][] = [
  ["G", "#4285F4"],
  ["o", "#EA4335"],
  ["o", "#FBBC05"],
  ["g", "#4285F4"],
  ["l", "#34A853"],
  ["e", "#EA4335"],
];

export function GoogleReviewsBadge() {
  return (
    <a
      href={business.gmb}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="100+ reviews on Google — read our Google reviews"
      className="fixed bottom-5 left-4 z-40 flex items-center gap-1.5 rounded-xl bg-white px-4 py-3 text-[13px] font-semibold leading-none text-[#3c4043] shadow-lg ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 sm:left-6"
    >
      <span>100+ reviews on</span>
      <span className="text-[22px] font-medium tracking-tight" style={{ fontFamily: "'Product Sans', Arial, sans-serif" }} aria-hidden="true">
        {letters.map(([c, color], i) => (
          <span key={i} style={{ color }}>{c}</span>
        ))}
      </span>
    </a>
  );
}
