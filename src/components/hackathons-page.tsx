"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/app-header";
import { PrimarySidebar } from "@/components/primary-sidebar";
import {
  formatDate,
  formatDateRange,
  isHackathonOpen,
  type Hackathon,
} from "@/lib/data";
import { fetchPublishedHackathons } from "@/lib/supabase/client";

type HackathonsPageProps = {
  initialHackathons: Hackathon[];
  live: boolean;
};

type StatusFilter = "all" | "open" | "closed";
type FormatFilter = "any" | "online" | "onsite";
type CostFilter = "any" | "free" | "paid";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAf9KGWX1xGjpxxqpcKw-8g5vTQiX_9i-51dF9zjrntEOqQDmRq72rIujS4wsFu4MR2Hl5t6lotpYnRvzlg3hPcj_CYnpDoW3QB8Mkb-hu4xVZUKgkmpNoRleaMEGC2niPqewlhofsz0W_GMBnLY1IhxVQ7VbidG8zNaT3shohLNmS71uuFq_BYTMmwDZ8vBcBv18TcAeljtPpYpGXJQQCj-aEMNdHEHEEUhRykxOtQ8ttx1wWItBg5Xi7DSppV5A";

function matchesQuery(hackathon: Hackathon, query: string): boolean {
  if (!query) return true;
  const haystack = [
    hackathon.name,
    hackathon.organiser,
    hackathon.description_en,
    hackathon.description_kh,
    hackathon.location,
    hackathon.prize,
    hackathon.eligibility,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function HackathonCard({
  hackathon,
  now,
}: {
  hackathon: Hackathon;
  now: number | null;
}) {
  const open = isHackathonOpen(hackathon, now);
  const dateRange = formatDateRange(hackathon.event_start, hackathon.event_end);
  const deadline = formatDate(hackathon.registration_deadline);

  return (
    <article
      className="hackathon-card rounded-xl border border-outline-variant bg-surface-container-lowest p-4 transition-colors hover:bg-surface-container-low sm:p-5"
      style={{ borderLeft: `4px solid ${open ? "#16A34A" : "#737373"}` }}
    >
      <div className="flex flex-col gap-5 md:flex-row">
        <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden rounded-[10px] border border-outline-variant bg-surface-container-low md:w-[200px] lg:w-[220px] xl:w-[240px]">
          {hackathon.cover_image_url ? (
            <img
              alt={hackathon.name}
              className="h-full w-full object-cover"
              src={hackathon.cover_image_url}
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-surface-container-low font-headline-md text-headline-md text-on-surface-variant">
              {hackathon.name.charAt(0)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            {hackathon.name}
          </h2>
          {hackathon.organiser ? (
            <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
              {hackathon.organiser}
            </p>
          ) : null}
          {hackathon.description_en ? (
            <p className="mt-2.5 font-body-sm text-body-sm text-on-surface-variant">
              {hackathon.description_en}
            </p>
          ) : null}
          {hackathon.description_kh ? (
            <p
              lang="km"
              className="mt-1.5 font-body-sm text-body-sm text-on-surface-variant"
            >
              {hackathon.description_kh}
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-label-sm text-label-sm text-on-surface-variant">
            {dateRange ? <span>{dateRange}</span> : null}
            {dateRange && hackathon.location ? (
              <span aria-hidden="true">·</span>
            ) : null}
            {hackathon.location ? <span>{hackathon.location}</span> : null}
            <span aria-hidden="true">·</span>
            <span>{hackathon.is_online ? "Online" : "In person"}</span>
            <span aria-hidden="true">·</span>
            <span>{hackathon.is_free ? "Free to enter" : "Paid entry"}</span>
            {hackathon.prize ? (
              <>
                <span aria-hidden="true">·</span>
                <span>Prize: {hackathon.prize}</span>
              </>
            ) : null}
          </div>

          {hackathon.eligibility ? (
            <p className="mt-2 font-label-sm text-label-sm text-on-surface-variant">
              Eligibility: {hackathon.eligibility}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-outline-variant pt-4 md:w-36 md:shrink-0 md:items-end md:border-l md:border-t-0 md:pl-5 md:pt-0 md:text-right">
          <div>
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-wider text-on-surface">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: open ? "#16A34A" : "#737373" }}
              />
              {open ? "OPEN" : "CLOSED"}
            </div>
            <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant">
              {open
                ? `Apply by ${deadline || "the event date"}`
                : `Closed ${deadline || "for registration"}`}
            </p>
          </div>
          <button
            type="button"
            disabled
            title="Hackathon detail pages are coming next"
            className={`inline-flex h-9 w-full items-center justify-center rounded-lg px-4 font-label-md text-label-md md:w-auto ${
              open
                ? "bg-primary text-on-primary"
                : "border border-outline-variant bg-surface-container-lowest text-on-surface"
            } cursor-not-allowed`}
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}

export function HackathonsPage({
  initialHackathons,
  live,
}: HackathonsPageProps) {
  const [hackathons, setHackathons] =
    useState<Hackathon[]>(initialHackathons);
  const [loading, setLoading] = useState(live);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("open");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("any");
  const [costFilter, setCostFilter] = useState<CostFilter>("any");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setNow(Date.now()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!live) return;

    let cancelled = false;
    fetchPublishedHackathons()
      .then((nextHackathons) => {
        if (!cancelled) setHackathons(nextHackathons);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError("Could not load hackathons from Supabase.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [live]);

  const counts = useMemo(() => {
    const open = hackathons.filter((hackathon) =>
      isHackathonOpen(hackathon, now),
    ).length;
    return {
      all: hackathons.length,
      open,
      closed: hackathons.length - open,
    };
  }, [hackathons, now]);

  const visibleHackathons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return hackathons.filter((hackathon) => {
      const open = isHackathonOpen(hackathon, now);
      if (statusFilter === "open" && !open) return false;
      if (statusFilter === "closed" && open) return false;

      if (formatFilter === "online" && !hackathon.is_online) return false;
      if (formatFilter === "onsite" && hackathon.is_online) return false;

      if (costFilter === "free" && !hackathon.is_free) return false;
      if (costFilter === "paid" && hackathon.is_free) return false;

      return matchesQuery(hackathon, normalizedQuery);
    });
  }, [hackathons, statusFilter, formatFilter, costFilter, query, now]);

  const organisers = useMemo(
    () =>
      Array.from(
        new Set(
          hackathons
            .map((hackathon) => hackathon.organiser)
            .filter((name): name is string => Boolean(name)),
        ),
      ).slice(0, 4),
    [hackathons],
  );

  const filterTabs: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "open", label: "Open" },
    { value: "closed", label: "Closed" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-surface-container-lowest text-on-surface">
      <AppHeader
        active="hackathons"
        query={query}
        onQueryChange={setQuery}
        placeholder="Search hackathons…"
        searchLabel="Search hackathons"
      />

      <section className="relative w-full overflow-hidden bg-primary">
        <img
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_IMAGE}
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between md:py-16">
          <div className="max-w-2xl">
            <p className="mb-2 font-label-sm text-label-sm uppercase tracking-wider text-white/80">
              CAMBODIA ONLY
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-white md:font-headline-lg md:text-headline-lg">
              Every hackathon in Cambodia, in one place.
            </h1>
            <p className="mt-3 font-body-md text-body-md text-white/85">
              Find upcoming opportunities from organisers across the country.
              Every listing is checked by a person.
            </p>
          </div>
          <div className="flex items-center gap-6 sm:gap-8">
            <div className="border-l border-white/30 pl-4 sm:pl-6">
              <div className="font-headline-md text-headline-md text-white">
                {hackathons.length}
              </div>
              <div className="font-label-sm text-label-sm text-white/80">
                hackathons listed
              </div>
            </div>
            <div className="border-l border-white/30 pl-4 sm:pl-6">
              <div className="font-headline-md text-headline-md text-white">
                Free
              </div>
              <div className="font-label-sm text-label-sm text-white/80">
                to list an event
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
          <PrimarySidebar
            active="hackathons"
            note="Every listing is checked by a person before it is added."
          />

          <div className="min-w-0">
            <section className="mb-7 flex flex-col gap-4 border-b border-outline-variant pb-5 xl:flex-row xl:items-center xl:justify-between">
              <div
                className="flex items-center gap-5 overflow-x-auto"
                role="group"
                aria-label="Filter hackathons by registration status"
              >
                {filterTabs.map((tab) => {
                  const active = statusFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      className={`whitespace-nowrap border-b-2 pb-2 font-label-md text-label-md transition-colors ${
                        active
                          ? "border-primary font-semibold text-on-surface"
                          : "border-transparent text-on-surface-variant hover:text-on-surface"
                      }`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatusFilter(tab.value)}
                    >
                      {tab.label} ({counts[tab.value]})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  className="h-9 cursor-pointer rounded-lg border border-outline-variant bg-surface-container-lowest pl-3 pr-8 font-label-md text-label-md text-on-surface focus:border-primary focus:outline-none focus:ring-0"
                  value={formatFilter}
                  onChange={(event) =>
                    setFormatFilter(event.target.value as FormatFilter)
                  }
                  aria-label="Filter by format"
                >
                  <option value="any">Format: Any</option>
                  <option value="online">Format: Online</option>
                  <option value="onsite">Format: In person</option>
                </select>
                <select
                  className="h-9 cursor-pointer rounded-lg border border-outline-variant bg-surface-container-lowest pl-3 pr-8 font-label-md text-label-md text-on-surface focus:border-primary focus:outline-none focus:ring-0"
                  value={costFilter}
                  onChange={(event) =>
                    setCostFilter(event.target.value as CostFilter)
                  }
                  aria-label="Filter by cost"
                >
                  <option value="any">Cost: Any</option>
                  <option value="free">Free to enter</option>
                  <option value="paid">Paid entry</option>
                </select>
              </div>
            </section>

            {loadError ? (
              <p className="mb-4 rounded-lg border border-outline-variant bg-surface-container-low p-3 font-body-sm text-body-sm text-on-surface-variant">
                {loadError}
              </p>
            ) : null}

            <div className="flex flex-col gap-4">
              {loading && hackathons.length === 0 ? (
                <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-8 text-center font-body-sm text-body-sm text-on-surface-variant">
                  Loading hackathons…
                </div>
              ) : visibleHackathons.length > 0 ? (
                visibleHackathons.map((hackathon) => (
                  <HackathonCard
                    key={hackathon.id}
                    hackathon={hackathon}
                    now={now}
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center">
                  <p className="font-title-md text-title-md text-on-surface">
                    No hackathons match these filters
                  </p>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                    Try another status, format, or clear your search.
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="flex w-full flex-col gap-5 lg:col-span-2 lg:grid lg:grid-cols-3">
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
              <h3 className="mb-4 font-title-md text-title-md text-on-surface">
                Organisers
              </h3>
              {organisers.length > 0 ? (
                <ul className="divide-y divide-outline-variant">
                  {organisers.map((organiser) => (
                    <li
                      key={organiser}
                      className="flex items-center gap-2.5 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                        {organiser.charAt(0).toUpperCase()}
                      </span>
                      <span className="truncate font-body-sm text-body-sm text-on-surface">
                        {organiser}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Organisers will appear here once hackathons are published.
                </p>
              )}
            </div>

            <div
              id="submit-event"
              className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5"
            >
              <h3 className="mb-1 font-title-md text-title-md text-on-surface">
                Are you an organiser?
              </h3>
              <p className="mb-4 font-body-sm text-body-sm text-on-surface-variant">
                Send us your hackathon details and we will review it before
                adding it to the directory.
              </p>
              <button
                type="button"
                disabled
                title="Organiser submission form is coming later"
                className="inline-flex h-9 w-full cursor-not-allowed items-center justify-center rounded-lg bg-primary px-4 font-label-md text-label-md text-on-primary"
              >
                Submit a hackathon
              </button>
            </div>

            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Every listing is checked by a person. Dates and fees come from
                the organiser’s page.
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
