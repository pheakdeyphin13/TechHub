import { Suspense } from "react";
import { FeedPage } from "@/components/feed-page";
import {
  POSTS_PAGE_SIZE,
  SAMPLE_HACKATHONS,
  SAMPLE_POSTS,
  type Hackathon,
  type Post,
} from "@/lib/data";
import {
  getPublishedHackathons,
  getPublishedPostsPage,
} from "@/lib/queries/posts";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

async function LiveFeed() {
  let initialPosts: Post[] = [];
  let initialHackathons: Hackathon[] = [];
  let initialHasMore = false;
  let initialError: string | null = null;

  try {
    const supabase = await createClient();
    const [postsPage, hackathons] = await Promise.all([
      getPublishedPostsPage(supabase, { offset: 0, limit: POSTS_PAGE_SIZE }),
      getPublishedHackathons(supabase, 10),
    ]);
    initialPosts = postsPage.posts;
    initialHasMore = postsPage.hasMore;
    initialHackathons = hackathons;
  } catch {
    initialError = "Could not load stories from Supabase.";
  }

  return (
    <FeedPage
      initialPosts={initialPosts}
      initialHackathons={initialHackathons}
      initialHasMore={initialHasMore}
      initialError={initialError}
      live={true}
    />
  );
}

function FeedFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-container-lowest px-4 font-body-sm text-body-sm text-on-surface-variant">
      Loading latest stories…
    </div>
  );
}

export default function Home() {
  const live = isSupabaseConfigured();

  if (!live) {
    return (
      <FeedPage
        initialPosts={SAMPLE_POSTS}
        initialHackathons={SAMPLE_HACKATHONS}
        initialHasMore={false}
        live={false}
      />
    );
  }

  return (
    <Suspense fallback={<FeedFallback />}>
      <LiveFeed />
    </Suspense>
  );
}
