"use client";
// "Write a review" on a property's page: a button that opens a short form for guests who stayed there.
// Reviews are saved as waiting; the host reads them and publishes the real ones from the admin panel (Reviews).
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CircleCheck, Loader2, PenLine, Star, X } from "lucide-react";
import { sendReview } from "@/lib/client-api";
import { useModal } from "@/lib/useModal";
import { Button } from "@/components/ui/Button";

const WHO = [
  { value: "family", label: "Family" },
  { value: "couple", label: "Couple" },
  { value: "friends", label: "Friends" },
  { value: "workation", label: "Work trip" },
  { value: "general", label: "Other" },
] as const;
type Who = (typeof WHO)[number]["value"];
const FEEL = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

/** The last 18 months, newest first, as "November 2026". */
function recentMonths() {
  const now = new Date();
  return Array.from({ length: 18 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - i, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" }));
}

export function WriteReview({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)} className={className}>
        <PenLine size={18} aria-hidden /> Write a review
      </Button>
      {open && <ReviewDialog slug={slug} name={name} onClose={() => setOpen(false)} />}
    </>
  );
}

function ReviewDialog({ slug, name, onClose }: { slug: string; name: string; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLInputElement>(null);
  const [months] = useState(recentMonths);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [who, setWho] = useState<Who>("family");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  useModal(box, backdrop, first, onClose);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) return setError("Please tap the stars to rate your stay.");
    const f = new FormData(e.currentTarget);
    const guestName = String(f.get("name") ?? "").trim();
    setSending(true);
    setError(null);
    const res = await sendReview({
      slug,
      guestName,
      guestType: who,
      rating,
      stayMonth: String(f.get("month") ?? ""),
      body: String(f.get("body") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      website: String(f.get("website") ?? ""),
    });
    setSending(false);
    if (res.ok) setSent(guestName);
    else setError(res.error.error);
  }

  const label = "text-xs font-semibold uppercase tracking-wider text-muted";
  const input = "mt-1 w-full rounded-[var(--radius-control)] border border-line bg-white px-3 py-2 text-base text-ink outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-forest/10";
  const shown = hover || rating;

  return createPortal(
    <div className="fixed inset-0 z-[85] flex items-end justify-center md:items-center md:p-6">
      <div ref={backdrop} className="absolute inset-0 bg-scrim/60 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby="review-title" className="relative max-h-[94svh] w-full overflow-y-auto overscroll-contain rounded-t-[1.6rem] bg-card shadow-2xl md:max-w-lg md:rounded-card" data-lenis-prevent>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid size-11 place-items-center rounded-full hover:bg-stone">
          <X size={22} aria-hidden />
        </button>

        <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 md:px-7 md:pb-7">
          {sent ? (
            <div className="py-4 text-center">
              <CircleCheck size={48} className="mx-auto text-pine-dark" aria-hidden />
              <p id="review-title" className="mt-3 font-display text-2xl text-heading">Thank you, {sent.split(" ")[0]}</p>
              <p className="mt-2 text-muted">Your review of {name} has been sent. It appears on this page once the host has checked it.</p>
              <Button type="button" onClick={onClose} className="mt-6 w-full">Back to the property</Button>
            </div>
          ) : (
            <>
              <p id="review-title" className="pr-10 font-display text-[1.75rem] leading-tight text-heading">Review your stay</p>
              <p className="mt-1 text-muted">How was {name}? Your review helps other guests choose.</p>

              <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
                <div role="group" aria-labelledby="stars-label">
                  <span id="stars-label" className={label}>Your rating</span>
                  <div className="mt-1 flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        onMouseEnter={() => setHover(n)}
                        aria-label={`${n} ${n === 1 ? "star" : "stars"}, ${FEEL[n].toLowerCase()}`}
                        aria-pressed={rating === n}
                        className="grid size-11 place-items-center rounded-full hover:bg-stone"
                      >
                        <Star size={28} aria-hidden className={n <= shown ? "fill-star text-star" : "text-line"} />
                      </button>
                    ))}
                    <span className="ml-2 text-sm font-medium text-heading" aria-live="polite">{FEEL[shown]}</span>
                  </div>
                </div>

                <div role="group" aria-labelledby="who-label">
                  <span id="who-label" className={label}>Who stayed</span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {WHO.map((w) => (
                      <button key={w.value} type="button" aria-pressed={who === w.value} onClick={() => setWho(w.value)} className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${who === w.value ? "border-forest bg-forest text-white" : "border-line bg-card text-heading hover:border-forest"}`}>
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block"><span className={label}>Your name</span><input ref={first} name="name" required minLength={2} maxLength={80} autoComplete="given-name" className={input} /></label>
                  <label className="block">
                    <span className={label}>When you stayed</span>
                    <select name="month" defaultValue={months[0]} className={`${input} h-[2.625rem]`}>
                      {months.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className={label}>Your review</span>
                  <textarea name="body" required minLength={20} maxLength={2000} rows={4} className={`${input} resize-none`} placeholder="What did you like? The rooms, the view, the host, the food..." />
                </label>

                <label className="block">
                  <span className={label}>Phone (optional)</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="+91" className={input} />
                  <span className="mt-1 block text-xs text-muted">Only the host sees this, to match your review to your booking. It is never shown.</span>
                </label>

                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                {error && <p className="text-sm text-red-800" role="alert">{error}</p>}
                <Button type="submit" disabled={sending} className="w-full">
                  {sending ? <Loader2 className="animate-spin" size={18} aria-hidden /> : null} Send review
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
