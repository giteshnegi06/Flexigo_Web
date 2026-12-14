import type { Metadata } from "next";
import { getContent, getSite } from "@/lib/api";
import { PolicyLayout } from "@/components/legal/PolicyLayout";

// Edited in the admin panel: Website text > Policies.
export async function generateMetadata(): Promise<Metadata> {
  const { policies } = await getContent();
  return { title: policies.privacy.title, description: policies.privacy.summary };
}

export default async function PrivacyPolicyPage() {
  const [site, content] = await Promise.all([getSite(), getContent()]);
  return <PolicyLayout current="privacy" policies={content.policies} site={site} />;
}
