"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ArrowBack, ArrowForward } from "@/components/icons";
import { ScreenSlot } from "./ScreenSlot";

export type Shot = { kind: "phone" | "desktop"; label: string };

// How the screenshots sit in a card, by theme: the frame around them, the placeholder itself and the round buttons.
export type ShotLook = {
  frame: string;
  frameStyle?: React.CSSProperties;
  slot: string;
  slotStyle?: React.CSSProperties;
};

type Props = {
  name: string;
  shots: Shot[];
  // "row": the phone screens of a mobile-only product side by side in one frame, each opening full screen.
  // "carousel": one desktop screen at a time, swiped or paged with arrows, each opening full screen.
  layout: "row" | "carousel";
  look: ShotLook;
};

// Where the full-screen view grows from: the centre of the picture that was tapped.
type Origin = { x: number; y: number };

function originOf(element: Element): Origin {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

// A project's screenshots in a card, and the full-screen view they open into (decided by Dima on 21.12.2026).
export function ShotGallery({ name, shots, layout, look }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const onOpen = (at: number, from: Element) => {
    setIndex(at);
    setOrigin(originOf(from));
    setOpen(true);
  };
  return (
    <>
      {layout === "row" ? <ShotRow shots={shots} look={look} onOpen={onOpen} /> : <ShotCarousel shots={shots} look={look} onOpen={onOpen} />}
      <Lightbox name={name} shots={shots} open={open} index={index} origin={origin} onIndex={setIndex} onClose={() => setOpen(false)} />
    </>
  );
}

type OpenAt = (index: number, from: Element) => void;

function ShotRow({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: OpenAt }) {
  const t = useTranslations("gallery");
  return (
    <div className={`flex aspect-[1440/900] items-center justify-center gap-3 px-3 py-2 ${look.frame}`} style={look.frameStyle}>
      {shots.map((shot, index) => (
        <button
          key={shot.label}
          type="button"
          aria-label={t("open", { label: shot.label })}
          onClick={(event) => onOpen(index, event.currentTarget)}
          className="group h-full cursor-zoom-in rounded-[20px]"
        >
          <ScreenSlot
            kind={shot.kind}
            label={shot.label}
            className={`h-full duration-(--motion-exit) ease-out group-hover:scale-[1.02] motion-safe:transition-[scale] ${look.slot}`}
            style={look.slotStyle}
          />
        </button>
      ))}
    </div>
  );
}

function isRtl(): boolean {
  return document.documentElement.dir === "rtl";
}

// A horizontal drag longer than this pages the screens; a shorter one is a tap.
const SWIPE = 50;

// One desktop screen at a time: the track slides by whole screens, paged with the arrows or a sideways swipe; a tap
// opens the screen full screen. Vertical swipes still scroll the page.
function ShotCarousel({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: OpenAt }) {
  const t = useTranslations("gallery");
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = (index: number) => setCurrent((index + shots.length) % shots.length);
  const arrow = "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75";

  return (
    <div className={`relative overflow-hidden ${look.frame}`} style={look.frameStyle}>
      <div
        onPointerDown={(event) => {
          start.current = event.clientX;
          swiped.current = false;
        }}
        onPointerUp={(event) => {
          if (start.current === null) return;
          const moved = event.clientX - start.current;
          start.current = null;
          if (Math.abs(moved) < SWIPE) return;
          swiped.current = true;
          // Dragging towards the start of the line shows the next screen, in either direction of writing.
          go(current + ((moved < 0) !== isRtl() ? 1 : -1));
        }}
        className="flex touch-pan-y duration-(--motion-slide) ease-out motion-safe:transition-transform"
        style={{ transform: `translateX(calc(${current * 100}% * var(--slide-dir, -1)))` }}
      >
        {shots.map((shot, index) => (
          <button
            key={shot.label}
            type="button"
            aria-label={t("open", { label: shot.label })}
            aria-hidden={index !== current}
            tabIndex={index === current ? 0 : -1}
            onClick={(event) => !swiped.current && onOpen(index, event.currentTarget)}
            className="w-full shrink-0 cursor-zoom-in"
          >
            <ScreenSlot kind={shot.kind} label={shot.label} className={`w-full select-none ${look.slot}`} style={look.slotStyle} />
          </button>
        ))}
      </div>
      {shots.length > 1 && (
        <>
          <button type="button" aria-label={t("prev")} onClick={() => go(current - 1)} className={`${arrow} start-3`}>
            <ArrowBack size={18} />
          </button>
          <button type="button" aria-label={t("next")} onClick={() => go(current + 1)} className={`${arrow} end-3`}>
            <ArrowForward size={18} />
          </button>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {shots.map((shot, index) => (
              <span key={shot.label} className={`size-1.5 rounded-full transition-colors ${index === current ? "bg-white" : "bg-white/40"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

type LightboxProps = {
  name: string;
  shots: Shot[];
  open: boolean;
  index: number;
  origin: Origin | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

// The full-screen view: one screen at a time over a dark ground, paged with the arrows (on screen and on the
// keyboard) or a swipe, closed with the cross, Escape or a tap beside the picture. A native <dialog>, so focus stays
// inside while it is open and comes back to the picture it was opened from.
// Motion (globals.css, .lightbox): the view grows out of the tapped picture and shrinks back into it, quicker on the
// way out; the next screen comes in from the side it is paged from.
function Lightbox({ name, shots, open, index, origin, onIndex, onClose }: LightboxProps) {
  const t = useTranslations("gallery");
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  // Which way the last page went: +1 forward, -1 back, 0 for the screen it opened on (no slide).
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  if (shots.length === 0) return null;
  const step = (by: number) => {
    setDirection(by);
    onIndex((index + by + shots.length) % shots.length);
  };
  // "Forward" is to the left in a right-to-left page, for the arrow keys and the swipe alike.
  const forward = (towardsRight: boolean) => (towardsRight !== isRtl() ? 1 : -1);
  // Closing tells the card at once — by the cross, a tap outside or Escape (cancel) — and again on the dialog's own
  // close event, which comes later; telling it twice changes nothing.
  const finish = () => {
    setDirection(0);
    onClose();
  };
  const close = () => {
    dialog.current?.close();
    finish();
  };
  const shot = shots[index];
  const control = "inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,scale] duration-(--motion-press) ease-out hover:bg-white/20 active:scale-[0.94]";
  const style = { "--from-x": `${origin?.x ?? 0}px`, "--from-y": `${origin?.y ?? 0}px` } as React.CSSProperties;

  return (
    <dialog
      ref={dialog}
      aria-label={t("dialog", { name })}
      style={origin ? style : undefined}
      onCancel={finish}
      onClose={finish}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(forward(true));
        if (event.key === "ArrowLeft") step(forward(false));
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onPointerDown={(event) => {
        start.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (start.current === null) return;
        const moved = event.clientX - start.current;
        start.current = null;
        if (Math.abs(moved) > SWIPE) step(forward(moved < 0));
      }}
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
    >
      <div className="lightbox-stage flex h-full flex-col items-center justify-center gap-4 p-4 md:p-8" onClick={(event) => event.target === event.currentTarget && close()}>
        <div className="flex w-full items-center justify-between">
          <span className="text-sm tabular-nums text-white/70">{t("counter", { n: index + 1, total: shots.length })}</span>
          <button type="button" aria-label={t("close")} onClick={close} className={control}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center gap-3 self-stretch">
          {shots.length > 1 && (
            <button type="button" aria-label={t("prev")} onClick={() => step(-1)} className={`${control} hidden shrink-0 md:inline-flex`}>
              <ArrowBack size={20} />
            </button>
          )}
          <ScreenSlot
            key={index}
            kind={shot.kind}
            label={shot.label}
            className={`select-none rounded-3xl bg-[#1e2127] font-label text-[#9a9da3] ${direction > 0 ? "lightbox-next" : direction < 0 ? "lightbox-prev" : ""} ${
              shot.kind === "phone" ? "h-[min(100%,82svh)] max-w-full" : "w-[min(100%,calc(78svh*1.6))]"
            }`}
          />
          {shots.length > 1 && (
            <button type="button" aria-label={t("next")} onClick={() => step(1)} className={`${control} hidden shrink-0 md:inline-flex`}>
              <ArrowForward size={20} />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
