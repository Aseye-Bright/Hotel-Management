let count = 0;
let release: (() => void) | null = null;

/**
 * Stops the page from scrolling behind an open modal: the document and any scrolling wrapper around the dialog.
 * Safe with several modals open at once. Returns the function that undoes it.
 */
export function lockScroll(from: HTMLElement): () => void {
  if (count++ === 0) {
    const doc = document.documentElement;
    const body = document.body;
    // Hiding the scrollbar would make the page jump sideways on desktop, so keep its width.
    const gap = window.innerWidth - doc.clientWidth;
    const saved: [HTMLElement, string][] = [];
    for (let n: HTMLElement | null = from.parentElement; n; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if (n === body || n === doc || oy === "auto" || oy === "scroll") {
        saved.push([n, n.style.overflow]);
        n.style.overflow = "hidden";
      }
    }
    const pad = body.style.paddingRight;
    if (gap > 0) body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + gap}px`;
    release = () => {
      for (const [n, o] of saved) n.style.overflow = o;
      body.style.paddingRight = pad;
    };
  }
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (--count === 0) {
      release?.();
      release = null;
    }
  };
}