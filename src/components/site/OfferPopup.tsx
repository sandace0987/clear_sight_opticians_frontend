import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { CONTACT_PHONE_RAW } from "@/lib/contact-config";

const STORAGE_KEY = "cso_promo_popup_last_shown";
const SESSION_HOURS = 24;

// Black Friday slide stops showing after Tue 2 Dec 2026 (IST).
const BLACK_FRIDAY_ENDS_AT = new Date("2026-12-03T00:00:00+05:30").getTime();

type SlideId = "black-friday" | "gen3";

function usePromoSession(): [boolean, () => void] {
  const [shouldShow, setShouldShow] = React.useState(false);

  React.useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw || Number.isNaN(Number(raw))) {
      setShouldShow(true);
      return;
    }
    if ((Date.now() - Number(raw)) / 3_600_000 >= SESSION_HOURS) setShouldShow(true);
  }, []);

  const dismiss = React.useCallback(() => {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setShouldShow(false);
  }, []);

  return [shouldShow, dismiss];
}

function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

function BlackFridaySlide({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div>
      <div className="flex justify-center bg-[#0b0b0b]">
        <img
          src="/promos/ray-ban-black-friday-2026.webp"
          alt="Clear Sight Opticians Ray-Ban Black Friday Sale"
          width={1080}
          height={1611}
          className="block h-auto max-h-[56vh] w-auto max-w-full"
        />
      </div>
      <div className="p-5 sm:p-6 bg-background">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-electric">
          Limited time · Ends 2 Dec
        </p>
        <h2
          id="promo-popup-title"
          className="mt-1 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
        >
          Ray-Ban <span className="font-serif italic font-medium text-electric">Black Friday.</span>
        </h2>
        <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <span>In-store at KPHB</span>
          <span aria-hidden>·</span>
          <span>Nizampet</span>
          <span aria-hidden>·</span>
          <span>Bowenpally</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            to="/ray-ban-glasses-hyderabad"
            onClick={onNavigate}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-ink"
          >
            Shop Ray-Ban <ArrowUpRight className="size-3.5" />
          </Link>
          <a
            href={whatsappLink(
              "Hi Clear Sight Opticians, I'd like to know more about the Ray-Ban Black Friday Sale.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-electric/50 hover:bg-secondary"
          >
            <MessageCircle className="size-3.5" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Gen3Slide({ onNavigate, isFirst }: { onNavigate: () => void; isFirst: boolean }) {
  return (
    <div>
      <div className="relative h-[210px] sm:h-[250px] overflow-hidden bg-[#111417] text-white">
        <img
          src="/products/ray-ban-meta-gen3/colourways/wayfarer-shiny-black-transitions-grey-front.webp"
          alt="Ray-Ban Meta Gen 3 Wayfarer in Shiny Black with Transitions Grey lenses"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111417]/75 via-transparent to-black/20" />
        <div className="absolute inset-x-0 top-0 flex items-center p-4 sm:p-5">
          <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] backdrop-blur-md">
            New collection · Gen 3
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-6 sm:pb-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/75">
            Ray-Ban Meta · Wayfarer &amp; Aviator
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6 bg-background">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-electric">
              Now at Clear Sight Opticians
            </p>
            <h2
              id={isFirst ? "promo-popup-title" : undefined}
              className="mt-1 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
            >
              Meet <span className="font-serif italic font-medium text-electric">Gen 3.</span>
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              3K video · Meta AI · Up to 9-hour battery
            </p>
          </div>
          <p className="text-sm font-semibold text-foreground">From ₹44,300</p>
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <span>Visit KPHB</span>
          <span aria-hidden>·</span>
          <span>Nizampet</span>
          <span aria-hidden>·</span>
          <span>Bowenpally</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            to="/ray-ban-meta-gen-3-hyderabad"
            onClick={onNavigate}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-sm transition-colors hover:bg-ink"
          >
            Explore Gen 3 <ArrowUpRight className="size-3.5" />
          </Link>
          <a
            href={whatsappLink(
              "Hi Clear Sight Opticians, I'd like to check Ray-Ban Meta Gen 3 Wayfarer and Aviator availability and book a demo in Hyderabad.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-electric/50 hover:bg-secondary"
          >
            <MessageCircle className="size-3.5" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export function OfferPopup() {
  const [shouldShow, dismiss] = usePromoSession();
  const [visible, setVisible] = React.useState(false);
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 0]);

  const slides = React.useMemo<SlideId[]>(
    () => (Date.now() < BLACK_FRIDAY_ENDS_AT ? ["black-friday", "gen3"] : ["gen3"]),
    [],
  );
  const hasMultiple = slides.length > 1;

  const paginate = React.useCallback(
    (step: number) => {
      setSlide(([current]) => [(current + step + slides.length) % slides.length, step]);
    },
    [slides.length],
  );

  React.useEffect(() => {
    if (!shouldShow) return;
    const timer = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(timer);
  }, [shouldShow]);

  const handleClose = React.useCallback(() => {
    setVisible(false);
    setTimeout(dismiss, 350);
  }, [dismiss]);

  React.useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (hasMultiple && event.key === "ArrowRight") paginate(1);
      if (hasMultiple && event.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, handleClose, hasMultiple, paginate]);

  const slideId = slides[index];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="promo-overlay"
          className="fixed inset-0 z-[200] flex items-center justify-center p-3.5 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-popup-title"
            className="relative w-full max-w-[510px] rounded-3xl overflow-hidden shadow-[0_28px_100px_-28px_rgba(0,0,0,0.65)] bg-background border border-white/15 my-auto"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close promotions"
              className="absolute right-4 top-4 z-10 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/70 sm:right-5 sm:top-5"
            >
              <X className="size-4" />
            </button>

            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={slideId}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 40 : -40 }),
                  center: { opacity: 1, x: 0 },
                  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -40 : 40 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                drag={hasMultiple ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) paginate(1);
                  else if (info.offset.x > 60) paginate(-1);
                }}
              >
                {slideId === "black-friday" ? (
                  <BlackFridaySlide onNavigate={handleClose} />
                ) : (
                  <Gen3Slide onNavigate={handleClose} isFirst={index === 0} />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="px-5 pb-4 sm:px-6 sm:pb-5 bg-background">
              {hasMultiple && (
                <div className="mb-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous promotion"
                    className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {slides.map((id, i) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSlide([i, i > index ? 1 : -1])}
                        aria-label={`Show promotion ${i + 1} of ${slides.length}`}
                        aria-current={i === index}
                        className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-electric" : "w-1.5 bg-border hover:bg-muted-foreground"}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next promotion"
                    className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
