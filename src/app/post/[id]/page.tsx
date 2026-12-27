import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetailPage } from "@/components/post-detail";
import { SAMPLE_POSTS } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Params = { id: string };

export async function generateStaticParams(): Promise<Params[]> {
  return SAMPLE_POSTS.map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/post/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = SAMPLE_POSTS.find((item) => item.id === id);

  if (!post) return { title: "Story not found" };

  return {
    title: post.title_en,
    description: post.summary_en ?? undefined,
  };
}

export default async function PostRoute({
  params,
}: PageProps<"/post/[id]">) {
  const { id } = await params;
  const live = isSupabaseConfigured();

  if (!live) {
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
    <PostDetailPage
      id={id}
      initialPost={null}
      initialRelated={[]}
      live={true}
    />
  );
}
