"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

type AppHeaderProps = {
  active: "feed" | "hackathons";
  query?: string;
  onQueryChange?: (value: string) => void;
  placeholder?: string;
  searchLabel?: string;
};

export function AppHeader({
  active,
  query = "",
  onQueryChange,
  placeholder = "Search…",
  searchLabel = "Search",
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex min-h-16 flex-wrap items-center gap-3 py-3 md:flex-nowrap md:py-0">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Khmer Tech Hub home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-title-md text-title-md font-bold text-on-primary">
              K
            </span>
            <span className="hidden font-title-md text-title-md font-bold tracking-tight text-on-surface sm:inline">
              Khmer Tech Hub
            </span>
          </Link>

          <form
            className={"order-3 flex w-full md:order-none md:mx-4 md:min-w-0 md:flex-1 md:justify-center " + (onQueryChange ? "" : "invisible")}
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="relative w-full md:max-w-sm">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-on-surface-variant"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest pl-10 pr-4 font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
                name="q"
                value={query}
                onChange={(event) => onQueryChange?.(event.target.value)}
                placeholder={placeholder}
                type="search"
                aria-label={searchLabel}
                autoComplete="off"
              />
            </div>
          </form>

          <div className="order-2 ml-auto flex shrink-0 items-center gap-3 sm:gap-4 md:order-none">
            <nav
              className="flex items-center gap-3 sm:gap-4 lg:hidden"
              aria-label="Main navigation"
            >
              <Link
                href="/"
                className={`pb-0.5 font-label-md text-label-md transition-colors ${
                  active === "feed"
                    ? "border-b-2 border-primary font-semibold text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                Feed
              </Link>
              <Link
                href="/hackathons"
                className={`pb-0.5 font-label-md text-label-md transition-colors ${
                  active === "hackathons"
                    ? "border-b-2 border-primary font-semibold text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                Hackathons
              </Link>
            </nav>

            <Link
              href="/hackathons#submit-event"
              className="hidden h-9 items-center rounded-lg bg-primary px-4 font-label-md text-label-md text-on-primary transition-all hover:bg-primary-container active:scale-[0.98] xl:inline-flex"
            >
              Submit a hackathon
            </Link>
            <button
              type="button"
              disabled
              title="Sign-in will be added next"
              className="hidden cursor-not-allowed font-label-md text-label-md text-on-surface-variant sm:inline"
            >
              Sign in
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
