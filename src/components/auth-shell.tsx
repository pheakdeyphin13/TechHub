import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

type AuthShellProps = {
  children: React.ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="w-full border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Khmer Tech Hub home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-title-md text-title-md font-bold text-on-primary">
              K
            </span>
            <span className="font-title-md text-title-md font-bold tracking-tight text-on-surface">
              Khmer Tech Hub
            </span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
