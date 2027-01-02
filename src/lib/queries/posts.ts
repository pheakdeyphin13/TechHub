import type { SupabaseClient } from "@supabase/supabase-js";
import { POSTS_PAGE_SIZE, type Hackathon, type Post } from "@/lib/data";

export const POST_LIST_COLUMNS =
  "id, title_en, title_kh, summary_en, summary_kh, category, source_name, source_url, cover_image_url, published_at";

export const POST_DETAIL_COLUMNS = `${POST_LIST_COLUMNS}, body_en, body_kh`;

export const HACKATHON_LIST_COLUMNS =
  "id, name, organiser, description_en, description_kh, eligibility, location, is_online, is_free, registration_deadline, event_start, event_end, prize, cover_image_url, website_url, source_url, status, published_at";

export type PaginatedPosts = {
  posts: Post[];
  hasMore: boolean;
};

export async function getPublishedPostsPage(
  supabase: SupabaseClient,
  options: { offset?: number; limit?: number } = {},
): Promise<PaginatedPosts> {
  const offset = options.offset ?? 0;
  const limit = options.limit ?? POSTS_PAGE_SIZE;

  // Fetch one extra row to know whether another page exists without a count query.
  const { data, error } = await supabase
    .from("posts")
    .select(POST_LIST_COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(offset, offset + limit);

  if (error) throw error;

  const rows = (data ?? []) as Post[];
  return {
    posts: rows.slice(0, limit),
    hasMore: rows.length > limit,
  };
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getPublishedPostById(
  supabase: SupabaseClient,
  id: string,
): Promise<Post | null> {
  if (!UUID_RE.test(id)) return null;

  const { data, error } = await supabase
    .from("posts")
    .select(POST_DETAIL_COLUMNS)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data ?? null) as Post | null;
}

export async function getRelatedPublishedPosts(
  supabase: SupabaseClient,
  excludeId: string,
  limit = 4,
): Promise<Post[]> {
  let query = supabase
    .from("posts")
    .select(POST_LIST_COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (UUID_RE.test(excludeId)) {
    query = query.neq("id", excludeId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPublishedHackathons(
  supabase: SupabaseClient,
  limit = 30,
): Promise<Hackathon[]> {
  const { data, error } = await supabase
    .from("hackathons")
    .select(HACKATHON_LIST_COLUMNS)
    .eq("status", "published")
    .order("registration_deadline", { ascending: true, nullsFirst: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as Hackathon[];
}
