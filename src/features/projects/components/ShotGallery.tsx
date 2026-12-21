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

// A project's screenshots in a card, and the full-screen view they open into (decided by Dima on 21.12.2026).
export function ShotGallery({ name, shots, layout, look }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {layout === "row" ? <ShotRow shots={shots} look={look} onOpen={setOpen} /> : <ShotCarousel shots={shots} look={look} onOpen={setOpen} />}
      <Lightbox name={name} shots={shots} index={open} onIndex={setOpen} />
    </>
  );
}

function ShotRow({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: (index: number) => void }) {
  const t = useTranslations("gallery");
  return (
    <div className={`flex aspect-[1440/900] items-center justify-center gap-3 px-3 py-2 ${look.frame}`} style={look.frameStyle}>
      {shots.map((shot, index) => (
        <button
          key={shot.label}
          type="button"
          aria-label={t("open", { label: shot.label })}
          onClick={() => onOpen(index)}
          className="h-full cursor-zoom-in rounded-[20px] transition-transform duration-200 hover:scale-[1.02] motion-reduce:transition-none"
        >
          <ScreenSlot kind={shot.kind} label={shot.label} className={`h-full ${look.slot}`} style={look.slotStyle} />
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
function ShotCarousel({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: (index: number) => void }) {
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
        className="flex touch-pan-y transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(calc(${current * 100}% * var(--slide-dir, -1)))` }}
      >
        {shots.map((shot, index) => (
          <button
            key={shot.label}
            type="button"
            aria-label={t("open", { label: shot.label })}
            aria-hidden={index !== current}
            tabIndex={index === current ? 0 : -1}
            onClick={() => !swiped.current && onOpen(index)}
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

type LightboxProps = { name: string; shots: Shot[]; index: number | null; onIndex: (index: number | null) => void };

// The full-screen view: one screen at a time over a dark ground, paged with the arrows (on screen and on the
// keyboard) or a swipe, closed with the cross, Escape or a tap beside the picture. A native <dialog>, so focus stays
// inside while it is open and comes back to the picture it was opened from.
function Lightbox({ name, shots, index, onIndex }: LightboxProps) {
  const t = useTranslations("gallery");
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (index !== null && !element.open) element.showModal();
    if (index === null && element.open) element.close();
  }, [index]);

  if (shots.length === 0) return null;
  const shown = index ?? 0;
  const step = (by: number) => onIndex((shown + by + shots.length) % shots.length);
  // "Forward" is to the left in a right-to-left page, for the arrow keys and the swipe alike.
  const forward = (towardsRight: boolean) => (towardsRight !== isRtl() ? 1 : -1);
  const shot = shots[shown];
  const control = "inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20";

  return (
    <dialog
      ref={dialog}
      aria-label={t("dialog", { name })}
      onClose={() => onIndex(null)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(forward(true));
        if (event.key === "ArrowLeft") step(forward(false));
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onPointerDown={(event) => {
        start.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (start.current === null) return;
        const moved = event.clientX - start.current;
        start.current = null;
        if (Math.abs(moved) > 50) step(forward(moved < 0));
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0b0c0e]/95 p-0 text-white backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col items-center justify-center gap-4 p-4 md:p-8" onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}>
        <div className="flex w-full items-center justify-between">
          <span className="text-sm text-white/70">{t("counter", { n: shown + 1, total: shots.length })}</span>
          <button type="button" aria-label={t("close")} onClick={() => dialog.current?.close()} className={control}>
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
            kind={shot.kind}
            label={shot.label}
            className={`select-none rounded-3xl bg-[#1e2127] font-label text-[#9a9da3] ${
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
