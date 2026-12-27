import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HackathonDetailPage } from "@/components/hackathon-detail";
import { SAMPLE_HACKATHONS } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Params = { id: string };

export async function generateStaticParams(): Promise<Params[]> {
  return SAMPLE_HACKATHONS.map((hackathon) => ({ id: hackathon.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/hackathons/[id]">): Promise<Metadata> {
  const { id } = await params;
  const hackathon = SAMPLE_HACKATHONS.find((item) => item.id === id);

  if (!hackathon) return { title: "Hackathon not found" };

  return {
    title: hackathon.name,
    description: hackathon.description_en ?? undefined,
  };
}

export default async function HackathonRoute({
  params,
}: PageProps<"/hackathons/[id]">) {
  const { id } = await params;
  const live = isSupabaseConfigured();

  if (!live) {
    const hackathon = SAMPLE_HACKATHONS.find((item) => item.id === id);
    if (!hackathon) notFound();

    return (
      <HackathonDetailPage
        id={id}
        initialHackathon={hackathon}
        live={false}
      />
    );
  }

  return (
    <HackathonDetailPage
      id={id}
      initialHackathon={null}
      live={true}
    />
  );
}
