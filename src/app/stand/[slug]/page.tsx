import type { Metadata } from "next";
import { seedStands as stands } from "@/data/stands";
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
  const stand = stands.find((s) => s.slug === slug);
  if (!stand) return { title: "Stand" };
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
  return <StandDetail slug={slug} />;
}
