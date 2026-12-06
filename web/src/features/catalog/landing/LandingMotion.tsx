"use client";

import { useEffect } from "react";

/**
 * Scroll-motion kit for the landing page, ported from the Glim template (MIT, 8B).
 * The scroll effects are CSS scroll-driven animations; this only measures things the CSS needs
 * (track widths, line positions), numbers list items (--i / --n) and adds "is-in" to reveal blocks.
 * The template's smooth-wheel script is left out on purpose: the page keeps native scrolling.
 * Without scroll-driven animation support, or with reduced motion, nothing runs and the page shows its finished layout.
 */
export default function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".lp");
    if (!root) return;

    const live = matchMedia("(prefers-reduced-motion: no-preference)").matches && CSS.supports("animation-timeline: view()");
    if (!live) return;
    root.setAttribute("data-8b-live", "");

    const cleanups: Array<() => void> = [];
    const measures = new Set<() => void>();
    let queued = false;
    let frame = 0;

    const run = (fn: () => void) => {
      try {
        fn();
      } catch (error) {
        console.error("[landing-motion] measure failed", error);
      }
    };
    const realign = () =>
      document.getAnimations().forEach((animation) => {
        if (animation.timeline && animation.timeline !== document.timeline && animation.playState === "running") {
          animation.pause();
          animation.play();
        }
      });
    const remeasure = () => {
      if (queued) return;
      queued = true;
      frame = requestAnimationFrame(() => {
        queued = false;
        measures.forEach(run);
        realign();
      });
    };
    const measure = (fn: () => void) => {
      measures.add(fn);
      run(fn);
    };
    const box = (element: HTMLElement) => {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;
      while (node) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { x, y, w: element.offsetWidth, h: element.offsetHeight };
    };
    const set = (element: Element, vars: Record<string, string | number>) => {
      for (const [name, value] of Object.entries(vars)) (element as HTMLElement).style.setProperty(name, String(value));
    };

    // --- numbering: gives each item of a [data-8b-items] group its --i and --n
    const number = () =>
      root.querySelectorAll<HTMLElement>("[data-8b-items]").forEach((group) => {
        let items: HTMLElement[];
        try {
          items = [...group.querySelectorAll<HTMLElement>(group.getAttribute("data-8b-items") ?? "")];
        } catch {
          return;
        }
        items.forEach((item, index) => {
          item.style.setProperty("--i", String(index));
          item.style.setProperty("--n", String(items.length));
        });
      });
    measures.add(number);
    number();

    frame = requestAnimationFrame(realign);
    const resize = new ResizeObserver(remeasure);
    resize.observe(document.body);
    cleanups.push(() => resize.disconnect());
    document.fonts?.ready.then(remeasure);
    window.addEventListener("load", remeasure);
    cleanups.push(() => window.removeEventListener("load", remeasure));

    // --- reveal: [data-8b-motion] blocks get "is-in" once they scroll near the bottom of the screen
    const at = (element: Element) => {
      const own = /^(\d{1,3}(?:\.\d+)?)%$/.exec((element.getAttribute("data-8b-enter") ?? "").trim());
      return own && +own[1] <= 100 ? +own[1] / 100 : 0.88;
    };
    const revealed: Element[] = [];
    let pending = [...root.querySelectorAll<HTMLElement>("[data-8b-motion]")].map((element) => ({ element, y: 0, at: at(element) }));
    let revealQueued = false;
    const check = () => {
      revealQueued = false;
      pending = pending.filter((item) => {
        if (item.y > scrollY + innerHeight * item.at) return true;
        item.element.classList.add("is-in");
        revealed.push(item.element);
        return false;
      });
    };
    const queueReveal = () => {
      if (!revealQueued) {
        revealQueued = true;
        requestAnimationFrame(check);
      }
    };
    measure(() => {
      pending.forEach((item) => {
        item.y = box(item.element).y;
      });
      queueReveal();
    });
    window.addEventListener("scroll", queueReveal, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", queueReveal);
      revealed.forEach((element) => element.classList.remove("is-in"));
    });

    // --- pause looping animations that are off screen
    const sheet = new CSSStyleSheet();
    sheet.replaceSync("[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    cleanups.push(() => {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
    });
    const watch = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-8b-off", !entry.isIntersecting)));
    cleanups.push(() => watch.disconnect());
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.getAnimations().forEach((animation) => {
        const effect = animation.effect as KeyframeEffect | null;
        const element = effect?.target;
        if (!element || watched.has(element) || effect.getTiming().iterations !== Infinity || animation.timeline !== document.timeline) return;
        watched.add(element);
        watch.observe(element);
      });
    scan();
    window.addEventListener("load", scan);
    document.addEventListener("animationstart", scan, true);
    cleanups.push(() => {
      window.removeEventListener("load", scan);
      document.removeEventListener("animationstart", scan, true);
    });

    // --- scene: rooms (sideways track, held while you scroll)
    try {
      const section = root.querySelector<HTMLElement>("#rooms");
      const track = section?.querySelector<HTMLElement>(".rm-track");
      if (section && track) {
        const rooms = [...track.querySelectorAll<HTMLElement>(".rm-room")];
        rooms.forEach((room) =>
          room.querySelectorAll<SVGPathElement>(".rm-room__squiggle path").forEach((path) => set(path, { "--rooms-dash": Math.ceil(path.getTotalLength()) + 2 })),
        );
        measure(() => {
          const view = document.documentElement.clientWidth;
          const travel = Math.max(0, track.scrollWidth - view);
          const pin = Math.round(travel * 0.85);
          const perPixel = travel ? pin / travel : 0;
          set(section, { "--rooms-travel": travel + "px", "--rooms-pin": pin + "px" });
          rooms.forEach((room) => {
            const from = room.offsetLeft - view * 0.78;
            const to = room.offsetLeft + room.offsetWidth / 2 - view * 0.5;
            const start = Math.max(0, from) * perPixel;
            set(room, { "--rooms-from": start + "px", "--rooms-to": Math.max(start + 1, to * perPixel) + "px", "--rooms-lit-from": Math.max(0, -from / (to - from)) });
          });
        });
      }
    } catch (error) {
      console.error("[landing-motion] rooms scene failed; it stays static", error);
    }

    // --- scene: makers (names look heavier near the middle of the screen)
    try {
      const names = [...root.querySelectorAll<HTMLElement>("#makers .mk-name")];
      const pen = document.createElement("canvas").getContext("2d");
      if (pen) {
        measure(() =>
          names.forEach((name) => {
            const style = getComputedStyle(name);
            const span = (weight: number) => {
              pen.font = `${weight} ${style.fontSize} ${style.fontFamily}`;
              return pen.measureText(name.textContent ?? "").width;
            };
            set(name, { "--makers-wide": (span(700) / span(300)).toFixed(4) });
          }),
        );
      }
    } catch (error) {
      console.error("[landing-motion] makers scene failed; it stays static", error);
    }

    // --- scene: repairs (the yellow line that sweeps down the photo)
    try {
      const section = root.querySelector<HTMLElement>("#repairs");
      const frameEl = section?.querySelector<HTMLElement>(".rp-frame");
      const line = section?.querySelector<HTMLElement>(".rp-line");
      if (section && frameEl && line) {
        measure(() =>
          set(line, {
            "--repairs-line-left": frameEl.offsetLeft + "px",
            "--repairs-line-top": frameEl.offsetTop + "px",
            "--repairs-line-width": (innerWidth >= 900 ? section.clientWidth - frameEl.offsetLeft : frameEl.offsetWidth) + "px",
            "--repairs-line-travel": frameEl.offsetHeight + "px",
          }),
        );
      }
    } catch (error) {
      console.error("[landing-motion] repairs scene failed; it stays static", error);
    }

    return () => {
      cancelAnimationFrame(frame);
      measures.clear();
      cleanups.forEach((fn) => fn());
      root.removeAttribute("data-8b-live");
    };
  }, []);

  return null;
}
