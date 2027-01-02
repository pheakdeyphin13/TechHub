import Link from "next/link";
import { AppHeader } from "@/components/app-header";
import { PrimarySidebar } from "@/components/primary-sidebar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-container-lowest text-on-surface">
      <AppHeader active="feed" />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
          <PrimarySidebar active="feed" />

          <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8 text-center sm:p-12">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              404
            </p>
            <h1 className="mt-2 font-headline-md text-headline-md text-on-surface">
              Page not found
            </h1>
            <p className="mx-auto mt-2 max-w-md font-body-sm text-body-sm text-on-surface-variant">
              This story or page does not exist, or it may have been
              unpublished.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 font-label-md text-label-md text-on-primary transition-colors hover:bg-primary-container"
            >
              Back to feed
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
