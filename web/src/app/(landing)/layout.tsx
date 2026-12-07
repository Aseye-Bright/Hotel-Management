import { Suspense, type ReactNode } from "react";
import PublicNav from "@/features/catalog/components/PublicNav";
import LandingNav from "@/features/catalog/landing/LandingNav";

/** Landing page is light mode only: drop the dark class before first paint (ForceLight handles client-side navigation). */
const LIGHT_NOW = `document.documentElement.classList.remove("fy-dark")`;

/**
 * The landing page is full width, so it has its own layout instead of the padded one in (public).
 * The same PublicNav sits over it as a fixed bar, without the theme toggle. LandingNav makes it see-through at the top.
 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LIGHT_NOW }} />
      <LandingNav>
        <Suspense fallback={<div aria-hidden="true" className="h-[66px] rounded-[22px] bg-muted sm:rounded-[26px]" />}>
          <PublicNav themeToggle={false} />
        </Suspense>
      </LandingNav>
      {children}
    </>
  );
}
