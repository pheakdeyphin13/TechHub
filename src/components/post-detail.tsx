"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/app-header";
import { PrimarySidebar } from "@/components/primary-sidebar";
import { formatDate, type Post } from "@/lib/data";
import {
  fetchPostById,
  fetchPublishedPosts,
} from "@/lib/supabase/client";

type PostDetailPageProps = {
  id: string;
  initialPost: Post | null;
  initialRelated: Post[];
  live: boolean;
};

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="inline-flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant transition-colors hover:text-on-surface"
      href={href}
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
      {label}
    </Link>
  );
}

export function PostDetailPage({
  id,
  initialPost,
  initialRelated,
  live,
}: PostDetailPageProps) {
  const [post, setPost] = useState<Post | null>(initialPost);
  const [related, setRelated] = useState<Post[]>(initialRelated);
  const [loading, setLoading] = useState(live && !initialPost);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!live || initialPost) return;

    let cancelled = false;
    Promise.all([fetchPostById(id), fetchPublishedPosts()])
      .then(([match, posts]) => {
        if (cancelled) return;
        setPost(match);
        if (!match) setNotFound(true);
        setRelated(
          posts.filter((item) => item.id !== id && item.id !== match?.id).slice(0, 4),
        );
      })
      .catch(() => {
        if (!cancelled) setLoadError("Could not load this story from Supabase.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [live, initialPost, id]);

  const categoryInitial = (
    post?.source_name?.trim().charAt(0) || "K"
  ).toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-surface-container-lowest text-on-surface">
      <AppHeader active="feed" />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
          <PrimarySidebar active="feed" />

          <div className="min-w-0">
            <div className="mb-4">
              <BackLink href="/" label="Back to feed" />
            </div>

            {loading ? (
              <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-8 text-center font-body-sm text-body-sm text-on-surface-variant">
                Loading story…
              </div>
            ) : loadError ? (
              <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center">
                <p className="font-title-md text-title-md text-on-surface">
                  Something went wrong
                </p>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  {loadError}
                </p>
              </div>
            ) : notFound || !post ? (
              <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center">
                <p className="font-title-md text-title-md text-on-surface">
                  Story not found
                </p>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  It may have been unpublished. Head back to the feed to see the
                  latest stories.
                </p>
              </div>
            ) : (
              <article className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-label-sm text-label-sm text-on-surface">
                    {post.category}
                  </span>
                  {post.published_at ? (
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {formatDate(post.published_at)}
                    </span>
                  ) : null}
                </div>

                <h1 className="mt-4 font-headline-md text-headline-md text-on-surface">
                  {post.title_en}
                </h1>
                {post.title_kh ? (
                  <p
                    lang="km"
                    className="mt-2 font-headline-sm text-headline-sm text-on-surface-variant"
                  >
                    {post.title_kh}
                  </p>
                ) : null}

                {post.cover_image_url ? (
                  <div className="mt-5 aspect-video overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low">
                    <img
                      alt=""
                      className="h-full w-full object-cover"
                      src={post.cover_image_url}
                    />
                  </div>
                ) : null}

                <div className="mt-5 flex flex-col gap-2.5">
                  {post.summary_en ? (
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {post.summary_en}
                    </p>
                  ) : null}
                  {post.summary_kh ? (
                    <p
                      lang="km"
                      className="font-body-md text-body-md text-on-surface-variant"
                    >
                      {post.summary_kh}
                    </p>
                  ) : null}
                </div>

                {post.body_en || post.body_kh ? (
                  <div className="mt-5 flex flex-col gap-4 border-t border-outline-variant pt-5">
                    {post.body_en ? (
                      <div className="whitespace-pre-line font-body-md text-body-md leading-relaxed text-on-surface">
                        {post.body_en}
                      </div>
                    ) : null}
                    {post.body_kh ? (
                      <div
                        lang="km"
                        className="whitespace-pre-line font-body-md text-body-md leading-relaxed text-on-surface-variant"
                      >
                        {post.body_kh}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {post.source_name || post.source_url ? (
                  <div className="mt-6 flex items-center gap-3 border-t border-outline-variant pt-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container font-label-sm text-label-sm font-bold text-on-surface">
                      {categoryInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="font-label-md text-label-md text-on-surface">
                        Source: {post.source_name || "Khmer Tech Hub"}
                      </p>
                      {post.source_url ? (
                        <a
                          className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:underline"
                          href={post.source_url}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Read the original ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </article>
            )}

            {related.length > 0 ? (
              <section className="mt-8">
                <h2 className="mb-3 font-title-md text-title-md text-on-surface">
                  More stories
                </h2>
                <div className="flex flex-col divide-y divide-outline-variant rounded-xl border border-outline-variant bg-surface-container-lowest">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      className="group flex items-center justify-between gap-4 p-4 transition-colors first:rounded-t-xl hover:bg-surface-container-low"
                      href={`/post/${item.id}`}
                    >
                      <div className="min-w-0">
                        <p className="truncate font-label-md text-label-md font-semibold text-on-surface group-hover:underline">
                          {item.title_en}
                        </p>
                        <p className="mt-0.5 font-label-sm text-label-sm text-on-surface-variant">
                          {item.category}
                          {item.published_at
                            ? ` · ${formatDate(item.published_at)}`
                            : ""}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-on-surface-variant"
                      >
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="hidden w-full flex-col gap-4 xl:sticky xl:top-20 xl:flex">
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Every story is reviewed by a person before it is published. The
                summary links back to the original source.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="mt-12 w-full border-t border-outline-variant bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            © 2026 Khmer Tech Hub
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Reviewed by people · Built for Cambodian tech students
          </span>
        </div>
      </footer>
    </div>
  );
}
