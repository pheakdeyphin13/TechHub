"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Hackathon, Post } from "@/lib/data";
import {
  getPublishedHackathons as queryPublishedHackathons,
  getPublishedPostById,
  getPublishedPostsPage,
  HACKATHON_LIST_COLUMNS,
  type PaginatedPosts,
} from "@/lib/queries/posts";
import { getSupabaseConfig } from "@/lib/supabase/config";

let browserClient: SupabaseClient | null = null;

export function createClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config) return null;

  browserClient ??= createBrowserClient(config.url, config.key);
  return browserClient;
}

function getClient(): SupabaseClient | null {
  return createClient();
}

export async function fetchPublishedPostsPage(options: {
  offset?: number;
  limit?: number;
} = {}): Promise<PaginatedPosts> {
  const supabase = getClient();
  if (!supabase) return { posts: [], hasMore: false };
  return getPublishedPostsPage(supabase, options);
}

export async function fetchPublishedPosts(): Promise<Post[]> {
  const { posts } = await fetchPublishedPostsPage({ offset: 0, limit: 30 });
  return posts;
}

export async function fetchPostById(id: string): Promise<Post | null> {
  const supabase = getClient();
  if (!supabase) return null;
  return getPublishedPostById(supabase, id);
}

export async function fetchHackathonById(id: string): Promise<Hackathon | null> {
  const supabase = getClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("hackathons")
    .select(HACKATHON_LIST_COLUMNS)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data ?? null) as Hackathon | null;
}

export async function fetchPublishedHackathons(): Promise<Hackathon[]> {
  const supabase = getClient();
  if (!supabase) return [];
  return queryPublishedHackathons(supabase);
}
