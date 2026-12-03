import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/config/site";
import { promotionActive } from "@/lib/shop-rules";
import { canDismissEntry, ENTRY_ANIMATION_MS } from "@/lib/entry-animation";
import { Button } from "@/components/ui/button";
import artwork from "@/assets/christmas-intro.png.asset.json";

export function OfferModal({ lang, now }: { lang: Lang; now: number | null }) {
  const [open, setOpen] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const focusRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const visible = open && (now === null || promotionActive(now));
  useEffect(() => {
    if (imageRef.current?.complete && imageRef.current.naturalWidth > 0) setLoaded(true);
  }, []);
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
        <img
          ref={imageRef}
          src={artwork.url}
          alt="Délices Maison — Christmas — -40% — ON PACKS 40 & 67"
          width={1024}
          height={1536}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setReady(true);
          }}
          className={loaded ? "entry-artwork entry-artwork-animated" : "entry-artwork"}
          draggable={false}
          fetchPriority="high"
        />
      </Button>
    </div>
  );
}
