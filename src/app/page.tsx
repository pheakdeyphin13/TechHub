import { FeedPage } from "@/components/feed-page";
import { SAMPLE_HACKATHONS, SAMPLE_POSTS } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function Home() {
  const live = isSupabaseConfigured();

  return (
    <FeedPage
      initialPosts={live ? [] : SAMPLE_POSTS}
      initialHackathons={live ? [] : SAMPLE_HACKATHONS}
      live={live}
    />
  );
}
