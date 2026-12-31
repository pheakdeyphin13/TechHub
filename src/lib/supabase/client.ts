"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Hackathon, Post } from "@/lib/data";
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

export async function fetchPublishedPosts(): Promise<Post[]> {
  const supabase = getClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, title_en, title_kh, summary_en, summary_kh, category, source_name, source_url, cover_image_url, published_at",
    )
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(30);

  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function fetchPostById(id: string): Promise<Post | null> {
  const supabase = getClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, title_en, title_kh, summary_en, summary_kh, category, source_name, source_url, cover_image_url, published_at",
    )
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data ?? null) as Post | null;
}

export async function fetchHackathonById(id: string): Promise<Hackathon | null> {
  const supabase = getClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("hackathons")
    .select(
      "id, name, organiser, description_en, description_kh, eligibility, location, is_online, is_free, registration_deadline, event_start, event_end, prize, cover_image_url, website_url, source_url, status, published_at",
    )
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data ?? null) as Hackathon | null;
}

export async function fetchPublishedHackathons(): Promise<Hackathon[]> {
  const supabase = getClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("hackathons")
    .select(
      "id, name, organiser, description_en, description_kh, eligibility, location, is_online, is_free, registration_deadline, event_start, event_end, prize, cover_image_url, website_url, source_url, status, published_at",
    )
    .eq("status", "published")
    .order("registration_deadline", { ascending: true, nullsFirst: false })
    .limit(30);

  if (error) throw error;
  return (data ?? []) as Hackathon[];
}
