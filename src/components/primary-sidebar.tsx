import Link from "next/link";

type PrimarySidebarProps = {
  active: "feed" | "hackathons";
  note?: string;
};

function NavIcon({ name }: { name: "feed" | "hackathons" | "saved" | "about" }) {
  const common = {
    className: "h-5 w-5 shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "feed") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (name === "hackathons") {
    return (
      <svg {...common}>
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
        <path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M9 20h6M10 17h4" />
      </svg>
    );
  }
  if (name === "saved") {
    return (
      <svg {...common}>
        <path d="M6 4h12v16l-6-4-6 4V4Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </svg>
  );
}

const itemClass =
  "flex items-center gap-3 rounded-lg px-3 py-2 font-label-md text-label-md transition-colors";

export function PrimarySidebar({
  active,
  note = "Every item is reviewed by a person before it is published.",
}: PrimarySidebarProps) {
  return (
    <aside className="hidden w-56 shrink-0 flex-col gap-6 lg:sticky lg:top-20 lg:flex">
      <nav className="flex flex-col gap-1" aria-label="Primary navigation">
        <Link
          href="/"
          aria-current={active === "feed" ? "page" : undefined}
          className={`${itemClass} ${
            active === "feed"
              ? "bg-surface-container-low font-semibold text-on-surface"
              : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
          }`}
        >
          <NavIcon name="feed" />
          <span>Feed</span>
        </Link>

        <Link
          href="/hackathons"
          aria-current={active === "hackathons" ? "page" : undefined}
          className={`${itemClass} ${
            active === "hackathons"
              ? "bg-surface-container-low font-semibold text-on-surface"
              : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
          }`}
        >
          <NavIcon name="hackathons" />
          <span>Hackathons</span>
        </Link>

        <span
          title="Available after sign-in"
          className={`${itemClass} cursor-not-allowed text-on-surface-variant opacity-60`}
        >
          <NavIcon name="saved" />
          <span>Saved</span>
        </span>

        <span
          title="About page is coming later"
          className={`${itemClass} cursor-not-allowed text-on-surface-variant opacity-60`}
        >
          <NavIcon name="about" />
          <span>About</span>
        </span>
      </nav>

      <hr className="border-outline-variant" />
      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3.5">
        <p className="font-body-sm text-body-sm text-on-surface-variant">{note}</p>
      </div>
    </aside>
  );
}
