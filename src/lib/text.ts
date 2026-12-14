// Website text from the admin panel can name live values: {host}, {phone}, {email}, {advance_percent},
// {tax_percent} and, in the reviews line, {count}. This fills them in. Unknown names are left as written.
import type { SiteInfo } from "./types";

export function fill(text: string, site: SiteInfo, extra: Record<string, string | number> = {}) {
  const values: Record<string, string | number> = {
    host: site.hostName || "the host",
    phone: site.phone,
    email: site.email,
    advance_percent: site.advancePercent,
    tax_percent: site.taxPercent,
    ...extra,
  };
  return text.replace(/\{([a-z_]+)\}/g, (all, name: string) => (name in values ? String(values[name]) : all));
}

/** A heading's text as an id for in-page links, for example "How to cancel" becomes "how-to-cancel". */
export const anchorId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
