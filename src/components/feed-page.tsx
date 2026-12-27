"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/app-header";
import { PrimarySidebar } from "@/components/primary-sidebar";
import {
  POST_CATEGORIES,
  formatDate,
  isHackathonOpen,
  type Hackathon,
  type Post,
} from "@/lib/data";
import {
  fetchPublishedHackathons,
  fetchPublishedPosts,
} from "@/lib/supabase/client";

type FeedPageProps = {
  initialPosts: Post[];
  initialHackathons: Hackathon[];
  live: boolean;
};

function matchesQuery(post: Post, query: string): boolean {
  if (!query) return true;
  const haystack = [
    post.title_en,
    post.title_kh,
    post.summary_en,
    post.summary_kh,
    post.category,
    post.source_name,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function PostCard({
  post,
  saved,
  onToggleSave,
}: {
  post: Post;
  saved: boolean;
  onToggleSave: () => void;
}) {
  const sourceInitial = (post.source_name?.trim().charAt(0) || "K").toUpperCase();

  return (
    <article className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 transition-colors hover:bg-surface-container-low sm:p-5">
      <div className="mb-3 flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container font-label-sm text-label-sm font-bold text-on-surface">
          {sourceInitial}
        </div>
        <div className="flex flex-wrap items-center gap-x-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="font-label-md text-label-md font-semibold text-on-surface">
            {post.source_name || "Khmer Tech Hub"}
          </span>
          {post.published_at ? (
            <span>· {formatDate(post.published_at)}</span>
          ) : null}
          <span>· in {post.category}</span>
        </div>
      </div>

      <div
        className={
          post.cover_image_url
            ? "grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-start"
            : ""
        }
      >
        <div className="min-w-0">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            <Link
              className="transition-colors hover:text-on-surface-variant hover:underline"
              href={`/post/${post.id}`}
            >
              {post.title_en}
            </Link>
          </h2>
          {post.title_kh ? (
            <p
              lang="km"
              className="mt-1 font-body-md text-body-md text-on-surface"
            >
              {post.title_kh}
            </p>
          ) : null}
          {post.summary_en ? (
            <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
              {post.summary_en}
            </p>
          ) : null}
          {post.summary_kh ? (
            <p
              lang="km"
              className="mt-1.5 font-body-sm text-body-sm text-on-surface-variant"
            >
              {post.summary_kh}
            </p>
          ) : null}

          {post.source_url ? (
            <a
              className="mt-3 inline-block font-label-md text-label-md text-on-surface hover:underline"
              href={post.source_url}
              target="_blank"
              rel="noreferrer noopener"
            >
              Read the original
            </a>
          ) : null}
        </div>

        {post.cover_image_url ? (
          <div className="order-first aspect-video overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low sm:order-none">
            <img
              src={post.cover_image_url}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-end">
        <button
          className={`save-btn inline-flex items-center gap-1.5 font-label-md text-label-md transition-colors ${
            saved
              ? "font-semibold text-on-surface"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
          type="button"
          aria-pressed={saved}
          onClick={onToggleSave}
        >
          <svg
            aria-hidden="true"
            className="h-[18px] w-[18px]"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
          >
            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
          </svg>
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>
    </article>
  );
}

export function FeedPage({
  initialPosts,
  initialHackathons,
  live,
}: FeedPageProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [hackathons, setHackathons] =
    useState<Hackathon[]>(initialHackathons);
  const [loading, setLoading] = useState(live);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleLimit, setVisibleLimit] = useState(5);
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set());
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setNow(Date.now()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!live) return;

    let cancelled = false;
    Promise.all([fetchPublishedPosts(), fetchPublishedHackathons()])
      .then(([nextPosts, nextHackathons]) => {
        if (cancelled) return;
        setPosts(nextPosts);
        setHackathons(nextHackathons);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError("Could not load stories from Supabase.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [live]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter(
      (post) =>
        (category === "all" || post.category === category) &&
        matchesQuery(post, normalizedQuery),
    );
  }, [posts, category, query]);

  const visiblePosts = filteredPosts.slice(0, visibleLimit);
  const openHackathons = hackathons
    .filter((hackathon) => isHackathonOpen(hackathon, now))
    .slice(0, 3);

  function toggleSaved(id: string) {
    setSavedPosts((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface-container-lowest text-on-surface">
      <AppHeader
        active="feed"
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          setVisibleLimit(5);
        }}
        placeholder="Search posts and topics…"
        searchLabel="Search posts"
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start xl:grid-cols-[14rem_minmax(0,1fr)_17.5rem]">
          <PrimarySidebar active="feed" />

          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-headline-md text-headline-md text-on-surface">
                  Latest stories
                </h1>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  Simple tech news, reviewed by a person before publishing.
                </p>
              </div>
              <label className="inline-flex items-center gap-2">
                <span className="sr-only">Filter posts by category</span>
                <select
                  className="h-9 cursor-pointer rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-label-md text-label-md text-on-surface focus:border-primary focus:outline-none focus:ring-0"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setVisibleLimit(5);
                  }}
                  aria-label="Filter posts by category"
                >
                  <option value="all">Category: All</option>
                  {POST_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {loadError ? (
              <p className="mb-4 rounded-lg border border-outline-variant bg-surface-container-low p-3 font-body-sm text-body-sm text-on-surface-variant">
                {loadError}
              </p>
            ) : null}

            <div className="flex flex-col gap-4">
              {loading && posts.length === 0 ? (
                <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-8 text-center font-body-sm text-body-sm text-on-surface-variant">
                  Loading latest stories…
                </div>
              ) : visiblePosts.length > 0 ? (
                visiblePosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    saved={savedPosts.has(post.id)}
                    onToggleSave={() => toggleSaved(post.id)}
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center">
                  <p className="font-title-md text-title-md text-on-surface">
                    {posts.length === 0
                      ? "No published stories yet"
                      : "No posts match your search"}
                  </p>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                    {posts.length === 0
                      ? "Approved stories will appear here once they are published."
                      : "Try another category or clear the search box."}
                  </p>
                </div>
              )}
            </div>

            {visiblePosts.length < filteredPosts.length ? (
              <div className="flex justify-center pt-5">
                <button
                  className="h-10 rounded-lg border border-outline-variant bg-surface-container-lowest px-6 font-label-md text-label-md text-on-surface transition-all hover:bg-surface-container-low active:scale-[0.98]"
                  type="button"
                  onClick={() => setVisibleLimit((limit) => limit + 5)}
                >
                  Load more posts
                </button>
              </div>
            ) : null}
          </div>

          <aside className="flex w-full flex-col gap-4 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-20">
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
              <h2 className="mb-3 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                HACKATHONS
              </h2>
              {openHackathons.length > 0 ? (
                <div className="mb-4 flex flex-col divide-y divide-outline-variant">
                  {openHackathons.map((hackathon) => (
                    <Link
                      key={hackathon.id}
                      className="group flex items-center gap-3 py-2.5 first:pt-0"
                      href={`/hackathons/${hackathon.id}`}
                    >
                      {hackathon.cover_image_url ? (
                        <img
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-lg border border-outline-variant object-cover"
                          src={hackathon.cover_image_url}
                          loading="lazy"
                        />
                      ) : (
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low font-label-md text-on-surface-variant">
                          {hackathon.name.charAt(0)}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-label-md text-label-md font-semibold text-on-surface group-hover:underline">
                          {hackathon.name}
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Apply by {formatDate(hackathon.registration_deadline)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mb-4 font-body-sm text-body-sm text-on-surface-variant">
                  No open hackathons yet.
                </p>
              )}
              <Link
                className="block w-full rounded-lg bg-primary py-2 text-center font-label-md text-label-md text-on-primary transition-colors hover:bg-primary-container"
                href="/hackathons"
              >
                See all hackathons
              </Link>
            </div>

            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Every item is reviewed by a person before it is published.
              </p>
            </div>

            <footer className="border-t border-outline-variant px-1 pt-3">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                © 2026 Khmer Tech Hub
              </p>
            </footer>
          </aside>
        </div>
      </main>
    </div>
  );
}
