import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStand, stands } from "@/data/stands";
import { StandDetail } from "@/components/StandDetail";

export function generateStaticParams() {
  return stands.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stand = getStand(slug);
  if (!stand) return {};
  return {
    title: `${stand.name} (Kios ${stand.code})`,
    description: `${stand.tagline}. ${stand.description}`,
  };
}

export default async function StandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stand = getStand(slug);
  if (!stand) notFound();
  return <StandDetail slug={stand.slug} />;
}
