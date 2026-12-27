"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/app-header";
import { PrimarySidebar } from "@/components/primary-sidebar";
import {
  formatDate,
  formatDateRange,
  type Hackathon,
} from "@/lib/data";
import { fetchHackathonById } from "@/lib/supabase/client";

type HackathonDetailPageProps = {
  id: string;
  initialHackathon: Hackathon | null;
  live: boolean;
};

function useCountdown(deadline: string | null): string | null {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    if (!deadline) return;

    const target = new Date(deadline).getTime();
    if (Number.isNaN(target)) return;

    function update() {
      const diff = target - Date.now();
      if (diff <= 0) {
        setText("Registration closed");
        return;
      }
      const days = Math.floor(diff / 86_400_000);
      const hours = Math.floor((diff % 86_400_000) / 3_600_000);
      const minutes = Math.floor((diff % 3_600_000) / 60_000);
      const seconds = Math.floor((diff % 60_000) / 1000);
      setText(
        days > 0
          ? `${days}d ${hours}h ${minutes}m`
          : `${hours}h ${minutes}m ${seconds}s`,
      );
    }

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [deadline]);

  return text;
}

function DetailRow({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 border-b border-outline-variant py-3 last:border-b-0">
      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
        {label}
      </span>
      <span className="font-body-md text-body-md text-on-surface">{value}</span>
    </div>
  );
}

export function HackathonDetailPage({
  id,
  initialHackathon,
  live,
}: HackathonDetailPageProps) {
  const [hackathon, setHackathon] = useState<Hackathon | null>(
    initialHackathon,
  );
  const [loading, setLoading] = useState(live && !initialHackathon);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!live || initialHackathon) return;

    let cancelled = false;
    fetchHackathonById(id)
      .then((match) => {
        if (cancelled) return;
        setHackathon(match);
        if (!match) setNotFound(true);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError("Could not load this hackathon from Supabase.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [live, initialHackathon, id]);

  const countdown = useCountdown(hackathon?.registration_deadline ?? null);
  const applyUrl = hackathon?.website_url || hackathon?.source_url || null;

  return (
    <div className="flex min-h-screen flex-col bg-surface-container-lowest text-on-surface">
      <AppHeader active="hackathons" />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
          <PrimarySidebar
            active="hackathons"
            note="Dates and fees come from the organiser's page."
          />

          <div className="min-w-0">
            <div className="mb-4">
              <Link
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-on-surface-variant transition-colors hover:text-on-surface"
                href="/hackathons"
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
                Back to hackathons
              </Link>
            </div>

            {loading ? (
              <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-8 text-center font-body-sm text-body-sm text-on-surface-variant">
                Loading hackathon…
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
            ) : notFound || !hackathon ? (
              <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center">
                <p className="font-title-md text-title-md text-on-surface">
                  Hackathon not found
                </p>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  It may have been unpublished. Head back to the directory to
                  see what is open.
                </p>
              </div>
            ) : (
              <article className="rounded-xl border border-outline-variant bg-surface-container-lowest">
                {hackathon.cover_image_url ? (
                  <div className="aspect-[3/1] w-full overflow-hidden rounded-t-xl border-b border-outline-variant bg-surface-container-low">
                    <img
                      alt=""
                      className="h-full w-full object-cover"
                      src={hackathon.cover_image_url}
                    />
                  </div>
                ) : null}

                <div className="p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                      style={{
                        color: countdown === "Registration closed" ? "#737373" : undefined,
                      }}
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            countdown === "Registration closed"
                              ? "#737373"
                              : "#16A34A",
                        }}
                      />
                      {countdown === "Registration closed" ? "CLOSED" : "OPEN"}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {hackathon.is_online ? "Online" : "In person"} ·{" "}
                      {hackathon.is_free ? "Free to enter" : "Paid entry"}
                    </span>
                  </div>

                  <h1 className="mt-4 font-headline-md text-headline-md text-on-surface">
                    {hackathon.name}
                  </h1>
                  {hackathon.organiser ? (
                    <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
                      Organised by {hackathon.organiser}
                    </p>
                  ) : null}

                  {countdown ? (
                    <div className="mt-5 rounded-lg border border-outline-variant bg-surface-container-low p-4">
                      <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                        {countdown === "Registration closed"
                          ? "Status"
                          : "Registration closes in"}
                      </p>
                      <p className="mt-1 font-headline-md text-headline-md text-on-surface">
                        {countdown}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    <DetailRow
                      label="Event dates"
                      value={formatDateRange(
                        hackathon.event_start,
                        hackathon.event_end,
                      )}
                    />
                    <DetailRow
                      label="Registration deadline"
                      value={formatDate(hackathon.registration_deadline)}
                    />
                    <DetailRow label="Location" value={hackathon.location} />
                    <DetailRow label="Prize" value={hackathon.prize} />
                    <DetailRow
                      label="Eligibility"
                      value={hackathon.eligibility}
                    />
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {hackathon.description_en ? (
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {hackathon.description_en}
                      </p>
                    ) : null}
                    {hackathon.description_kh ? (
                      <p
                        lang="km"
                        className="font-body-md text-body-md text-on-surface-variant"
                      >
                        {hackathon.description_kh}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-outline-variant pt-5">
                    {applyUrl ? (
                      <a
                        className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 font-label-md text-label-md text-on-primary transition-all hover:bg-primary-container active:scale-[0.98]"
                        href={applyUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        Apply on organiser’s site ↗
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="No application link was provided"
                        className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest px-5 font-label-md text-label-md text-on-surface-variant"
                      >
                        Apply on organiser’s site
                      </button>
                    )}
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Always confirm details on the organiser’s page.
                    </span>
                  </div>
                </div>
              </article>
            )}
          </div>

          <aside className="hidden w-full flex-col gap-4 xl:sticky xl:top-20 xl:flex">
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Every listing is checked by a person before it is added. Know
                of a missing hackathon? Use “Submit a hackathon” in the header.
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
