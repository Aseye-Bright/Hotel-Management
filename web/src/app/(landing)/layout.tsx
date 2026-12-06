import { Suspense, type ReactNode } from "react";
import PublicNav from "@/features/catalog/components/PublicNav";

/** Landing page is light mode only: drop the dark class before first paint (ForceLight handles client-side navigation). */
const LIGHT_NOW = `document.documentElement.classList.remove("fy-dark")`;

/**
 * The landing page is full width, so it has its own layout instead of the padded one in (public).
 * The same PublicNav sits over it as a fixed bar, without the theme toggle.
 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LIGHT_NOW }} />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="pointer-events-auto mx-auto w-full max-w-6xl">
          <Suspense fallback={<div aria-hidden="true" className="h-[66px] rounded-[22px] bg-muted sm:rounded-[26px]" />}>
            <PublicNav themeToggle={false} />
          </Suspense>
        </div>
      </div>
      {children}
    </>
  );
}
