import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/features/shared/components/ui/Logo";
import { siteConfig } from "@/features/shared/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
      <section className="w-full max-w-lg rounded-[26px] bg-muted px-6 py-12 text-center sm:px-10 sm:py-14">
        <span className="inline-flex items-center gap-2.5">
          <Logo className="h-10 w-10 flex-none text-[var(--fy-mark)]" />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">{siteConfig.name}</span>
        </span>

        <p aria-hidden="true" className="mt-8 text-[clamp(88px,22vw,150px)] font-semibold leading-none tracking-[-0.06em] text-[var(--fy-hatch)]">
          404
        </p>

        <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">This page isn&rsquo;t here</h1>
        <p className="mx-auto mt-2 max-w-sm text-[14.5px] text-muted-foreground">
          The link may be broken, or the page may have moved. Let&rsquo;s get you back to somewhere familiar.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="fy-focus inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-[14px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            Back to home
          </Link>
          <Link
            href="/dashboard"
            className="fy-focus inline-flex h-11 items-center justify-center rounded-full bg-[var(--fy-soft)] px-6 text-[14px] font-semibold text-foreground transition-opacity hover:opacity-80"
          >
            Go to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}