import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/config/site";
import { promotionActive } from "@/lib/shop-rules";
import { canDismissEntry, ENTRY_ANIMATION_MS } from "@/lib/entry-animation";
import { Button } from "@/components/ui/button";
import artwork from "@/assets/christmas-intro-60.png.asset.json";

export function OfferModal({ lang, now }: { lang: Lang; now: number | null }) {
  const [open, setOpen] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const focusRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const visible = open && (now === null || promotionActive(now));
  useEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) return;
    if (image.naturalWidth > 0) setLoaded(true);
    else setOpen(false);
  }, []);
  useEffect(() => {
    if (!visible || loaded) return;
    // A stalled download must never leave the visitor behind a permanent scrim.
    const timeout = window.setTimeout(() => setOpen(false), 8000);
    return () => window.clearTimeout(timeout);
  }, [visible, loaded]);
  useEffect(() => {
    if (!loaded) return;
    const timer = window.setTimeout(
      () => setReady(canDismissEntry(ENTRY_ANIMATION_MS)),
      ENTRY_ANIMATION_MS,
    );
    return () => window.clearTimeout(timer);
  }, [loaded]);
  useEffect(() => {
    if (!visible) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    focusRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [visible]);
  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && ready) setOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        focusRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, ready]);
  if (!visible) return null;
  return (
    <div
      className="entry-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={lang === "fr" ? "Offre de Noël Délices Maison" : "Délices Maison Christmas offer"}
      data-ready={ready}
    >
      <Button
        ref={focusRef}
        type="button"
        variant="entry"
        size="entry"
        aria-label={lang === "fr" ? "Accéder au site" : "Enter the shop"}
        aria-disabled={!ready}
        onClick={() => {
          if (ready) setOpen(false);
        }}
      >
        <span
          className={loaded ? "entry-artwork-frame entry-artwork-loaded" : "entry-artwork-frame"}
        >
          <img
            ref={imageRef}
            src={artwork.url}
            alt="Délices Maison — Christmas — -40% — ON PACKS 40 & 60"
            width={1024}
            height={1536}
            onLoad={() => setLoaded(true)}
            onError={() => {
              setOpen(false);
            }}
            className="entry-artwork entry-artwork-top"
            draggable={false}
            fetchPriority="high"
          />
          <img
            src={artwork.url}
            alt=""
            aria-hidden="true"
            width={1024}
            height={1536}
            className="entry-artwork entry-artwork-bottom"
            draggable={false}
          />
        </span>
      </Button>
    </div>
  );
}
