import type { Metadata } from "next";
import { HackathonsPage } from "@/components/hackathons-page";
import { SAMPLE_HACKATHONS } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Hackathons",
  description: "Hackathon opportunities for Cambodian tech students.",
};

export default function HackathonsRoute() {
  const live = isSupabaseConfigured();

  return (
    <HackathonsPage
      initialHackathons={live ? [] : SAMPLE_HACKATHONS}
      live={live}
    />
  );
}
