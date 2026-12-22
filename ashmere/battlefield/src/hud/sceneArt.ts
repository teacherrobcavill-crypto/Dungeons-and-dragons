/**
 * Brings the story illustrations to life: finds each scene picture on the page (not
 * portraits) and lays its moving effects over it.
 */

import { BackdropFx, sceneForArt } from "./BackdropFx.js";

const PICTURES = [
  ".art-plate img.art-img",
  ".art-district-banner img.art-img",
  ".hero-bleed-media img.art-img",
  ".art-lightbox-inner img"
].join(",");

/** Story pages are rebuilt on every turn, so watch for pictures coming and going. */
export function watchSceneArt(): void {
  if (
    typeof document === "undefined" ||
    !document.documentElement ||
    typeof MutationObserver === "undefined" ||
    typeof ResizeObserver === "undefined" ||
    typeof IntersectionObserver === "undefined"
  ) {
    return;
  }
  const shown = new Map<HTMLImageElement, () => void>();
  let queued = false;
  const scan = () => {
    queued = false;
    for (const [image, stop] of shown) {
      if (image.isConnected) continue;
      stop();
      shown.delete(image);
    }
    document.querySelectorAll<HTMLImageElement>(PICTURES).forEach((image) => {
      if (!shown.has(image)) shown.set(image, animate(image));
    });
  };
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(scan);
  }).observe(document.documentElement, { childList: true, subtree: true });
  scan();
}

/** Returns how to stop. */
function animate(image: HTMLImageElement): () => void {
  let fx: BackdropFx | null = null;
  let onScreen = true;

  const place = () => fx?.place(image.offsetLeft, image.offsetTop, image.offsetWidth, image.offsetHeight);
  // Runs again if the picture changes, as when missing state art falls back to the plain one.
  const load = () => {
    const url = image.currentSrc || image.src;
    if (!image.naturalWidth || !image.parentElement || !sceneForArt(url)) return;
    fx ??= new BackdropFx(image.parentElement, { art: true });
    fx.setBackdrop(url);
    fx.setPaused(!onScreen);
    place();
  };

  const resized = new ResizeObserver(place);
  resized.observe(image);
  const seen = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1]!.isIntersecting;
    fx?.setPaused(!onScreen);
  });
  seen.observe(image);
  image.addEventListener("load", load);
  if (image.complete) load();

  return () => {
    image.removeEventListener("load", load);
    resized.disconnect();
    seen.disconnect();
    fx?.dispose();
    fx = null;
  };
}
