import { Suspense, type ReactNode } from "react";
import PublicNav from "@/features/catalog/components/PublicNav";
import LandingNav from "@/features/catalog/landing/LandingNav";

/**
 * The landing page is full width, so it has its own layout instead of the padded one in (public).
 * The same PublicNav sits over it as a fixed bar, without the theme toggle. LandingNav makes it see-through at the top.
 * Light mode only: ForceLight handles client-side navigation, and THEME_SCRIPT in app/layout.tsx skips the dark class on "/".
 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LandingNav>
        <Suspense fallback={<div aria-hidden="true" className="h-[66px] rounded-[22px] bg-muted sm:rounded-[26px]" />}>
          <PublicNav themeToggle={false} />
        </Suspense>
      </LandingNav>
      {children}
    </>
  );
}