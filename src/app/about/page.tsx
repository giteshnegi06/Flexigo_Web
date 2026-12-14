import type { Metadata } from "next";
import { getContent, getReviews, getSite } from "@/lib/api";
import { whatsappLink } from "@/lib/format";
import { fill } from "@/lib/text";
import { Markdown } from "@/components/ui/Markdown";
import { Reviews } from "@/components/home/Reviews";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = { title: "About your host", description: "FlexiGo Stays is run by the Flexigo Holidays team in Shimla. Meet the host, read reviews and FAQs." };

export default async function AboutPage() {
  const [site, reviews, content] = await Promise.all([getSite(), getReviews(), getContent()]);
  const { about, faqs } = content;
  return (
    <div className="mx-auto max-w-site px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pt-32">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pine-dark">{about.eyebrow}</p>
          <h1 className="mt-3 text-[2rem] sm:text-[2.6rem]">{about.title}</h1>
          <Markdown className="policy-body mt-5 space-y-4 text-lg text-muted">{fill(about.body, site)}</Markdown>
          <ButtonLink href={whatsappLink(site.whatsappNumber, "Hi, I have a question about FlexiGo Stays.")} variant="whatsapp" className="mt-8"><WhatsAppIcon size={18} /> Message the host</ButtonLink>
        </div>
        <div className="divide-y divide-line self-start border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-heading">
                {f.q}
                <span className="text-2xl text-pine transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-muted">{fill(f.a, site)}</p>
            </details>
          ))}
        </div>
      </div>
      <section className="mt-20" aria-labelledby="about-reviews">
        <h2 id="about-reviews" className="text-3xl sm:text-4xl">Guest reviews</h2>
        <div className="mt-6"><Reviews reviews={reviews} /></div>
      </section>
    </div>
  );
}
