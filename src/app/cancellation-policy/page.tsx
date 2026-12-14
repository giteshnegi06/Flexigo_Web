import type { Metadata } from "next";
import { getContent, getSite } from "@/lib/api";
import { PolicyLayout } from "@/components/legal/PolicyLayout";

// Edited in the admin panel: Website text > Policies.
export async function generateMetadata(): Promise<Metadata> {
  const { policies } = await getContent();
  return { title: policies.cancellation.title, description: policies.cancellation.summary };
}

export default async function CancellationPolicyPage() {
  const [site, content] = await Promise.all([getSite(), getContent()]);
  return <PolicyLayout current="cancellation" policies={content.policies} site={site} />;
}
