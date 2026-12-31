"use client";

import type { User } from "@supabase/supabase-js";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

type PublicProfile = {
  id: string;
  username: string;
  avatar_url: string | null;
};

export function AccountMenu() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(() => createClient() !== null);
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    let active = true;

    async function loadProfile(currentUser: User | null) {
      if (!currentUser || !supabase) {
        if (active) setProfile(null);
        return;
      }

      // Public profile fields only (RULES.md #4: never select role or telegram_user_id)
      const { data } = await supabase
        .from("profiles")
        .select("id, username, avatar_url")
        .eq("id", currentUser.id)
        .maybeSingle();

      if (active) {
        setProfile((data as PublicProfile | null) ?? null);
      }
    }

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUser(data.user ?? null);
      setLoading(false);
      void loadProfile(data.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setLoading(false);
      void loadProfile(nextUser);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  async function handleSignOut() {
    setSigningOut(true);
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setOpen(false);
    setSigningOut(false);
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return (
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-pulse rounded-full bg-surface-container-low sm:w-16 sm:rounded-lg"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex h-8 items-center rounded-lg border border-outline-variant bg-surface-container-lowest px-3 font-label-md text-label-md text-on-surface transition-colors hover:bg-surface-container-low"
      >
        Sign in
      </Link>
    );
  }

  const displayName =
    profile?.username ||
    user.user_metadata?.username ||
    user.email?.split("@")[0] ||
    "Account";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-outline-variant bg-primary font-label-md text-label-md font-semibold text-on-primary transition-opacity hover:opacity-90"
      >
        {profile?.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.avatar_url}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          initial
        )}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg"
        >
          <div className="border-b border-border px-2.5 pb-2.5 pt-1">
            <p className="truncate text-sm font-medium text-foreground">
              {displayName}
            </p>
            {user.email ? (
              <p className="truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            ) : null}
          </div>

          <div className="pt-1.5">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              role="menuitem"
              className="w-full justify-start text-foreground"
              onClick={handleSignOut}
              disabled={signingOut}
            >
              <LogOut className="size-4" />
              {signingOut ? "Signing out…" : "Sign out"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
