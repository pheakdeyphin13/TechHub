import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostDetailPage } from "@/components/post-detail";
import { SAMPLE_POSTS } from "@/lib/data";
import {
  getPublishedPostById,
  getRelatedPublishedPosts,
} from "@/lib/queries/posts";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata({
  params,
}: PageProps<"/post/[id]">): Promise<Metadata> {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    const post = SAMPLE_POSTS.find((item) => item.id === id);
    if (!post) return { title: "Story not found" };
    return {
      title: post.title_en,
      description: post.summary_en ?? undefined,
    };
  }

  try {
    const supabase = await createClient();
    const post = await getPublishedPostById(supabase, id);
    if (!post) return { title: "Story not found" };
    return {
      title: post.title_en,
      description: post.summary_en ?? undefined,
    };
  } catch {
    return { title: "Khmer Tech Hub" };
  }
}

async function LivePost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [post, related] = await Promise.all([
    getPublishedPostById(supabase, id),
    getRelatedPublishedPosts(supabase, id, 4),
  ]);

  if (!post) notFound();

  return (
    <PostDetailPage
      id={id}
      initialPost={post}
      initialRelated={related}
      live={true}
    />
  );
}

function PostFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-container-lowest px-4 font-body-sm text-body-sm text-on-surface-variant">
      Loading story…
    </div>
  );
}

export default async function PostRoute({
  params,
}: PageProps<"/post/[id]">) {
  const live = isSupabaseConfigured();

  if (!live) {
    const { id } = await params;
    const post = SAMPLE_POSTS.find((item) => item.id === id);
    if (!post) notFound();

    const related = SAMPLE_POSTS.filter(
      (item) => item.id !== post.id,
    ).slice(0, 4);

    return (
      <PostDetailPage
        id={id}
        initialPost={post}
        initialRelated={related}
        live={false}
      />
    );
  }

  return (
    <Suspense fallback={<PostFallback />}>
      <LivePost params={params} />
    </Suspense>
  );
}
