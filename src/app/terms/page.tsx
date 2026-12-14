import type { Metadata } from "next";
import { getContent, getSite } from "@/lib/api";
import { PolicyLayout } from "@/components/legal/PolicyLayout";

// Edited in the admin panel: Website text > Policies.
export async function generateMetadata(): Promise<Metadata> {
  const { policies } = await getContent();
  return { title: policies.terms.title, description: policies.terms.summary };
}

export default async function TermsPage() {
  const [site, content] = await Promise.all([getSite(), getContent()]);
  return <PolicyLayout current="terms" policies={content.policies} site={site} />;
}
