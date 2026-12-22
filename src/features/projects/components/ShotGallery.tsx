"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { ArrowBack, ArrowForward } from "@/components/icons";
import { SHEET_CONTROL, SHEET_DIALOG, useSheet } from "@/components/useSheet";
import { ScreenSlot } from "./ScreenSlot";
import { useNearShots } from "../hooks/useNearShots";

export type Shot = { kind: "phone" | "desktop"; label: string; src?: string };

// How the screenshots sit in a card, by theme: the frame around them, the placeholder itself and the round buttons.
export type ShotLook = {
  frame: string;
  // The corners of the desktop screen inside the frame (the carousel); 12px unless set.
  clip?: string;
  frameStyle?: React.CSSProperties;
  slot: string;
  slotStyle?: React.CSSProperties;
};

type Props = {
  name: string;
  shots: Shot[];
  // "row": the phone screens of a mobile-only product side by side in one frame, each opening full screen.
  // "carousel": one desktop screen at a time, swiped or paged with arrows, each opening full screen.
  // "rail": a row wider than the screen to swipe through on a phone, each screen opening full screen.
  layout: "row" | "carousel" | "rail";
  look: ShotLook;
};

// A project's screenshots in a card, and the full-screen view they open into (decided by Dima on 21.12.2026).
export function ShotGallery({ name, shots, layout, look }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const onOpen = (at: number) => {
    setIndex(at);
    setOpen(true);
  };
  return (
    <>
      {layout === "row" && <ShotRow shots={shots} look={look} onOpen={onOpen} />}
      {layout === "carousel" && <ShotCarousel shots={shots} look={look} onOpen={onOpen} />}
      {layout === "rail" && <ShotRail shots={shots} look={look} onOpen={onOpen} />}
      <Lightbox name={name} shots={shots} open={open} index={index} onIndex={setIndex} onClose={() => setOpen(false)} />
    </>
  );
}

type OpenAt = (index: number) => void;

// At most three phones fit side by side in the frame; the full-screen view pages through all of them.
const ROW_MAX = 3;

// How wide each layout draws a screenshot, so the browser fetches a file sharp enough for it and no larger: a phone in
// the row is at most ~320px; the carousel fills its column (~880px on a project page); the rail's slots are fixed.
const SIZES = {
  row: "(min-width: 768px) 320px, 30vw",
  carousel: "(min-width: 1280px) 900px, (min-width: 768px) 70vw, 100vw",
  rail: { phone: "220px", desktop: "300px" },
} as const;

function ShotRow({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: OpenAt }) {
  const t = useTranslations("gallery");
  return (
    <div className={`p-2 ${look.frame}`} style={look.frameStyle}>
      <div className="flex aspect-[1440/900] items-center justify-center gap-3">
        {shots.slice(0, ROW_MAX).map((shot, index) => (
          <button
            key={shot.label}
            type="button"
            aria-label={t("open", { label: shot.label })}
            onClick={() => onOpen(index)}
            className="group h-full cursor-zoom-in rounded-[20px]"
          >
            <ScreenSlot
              kind={shot.kind}
              label={shot.label}
              src={shot.src}
              sizes={SIZES.row}
              className={`h-full duration-(--motion-exit) ease-out group-hover:scale-[1.02] motion-safe:transition-[scale] ${look.slot}`}
              style={look.slotStyle}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// The screens of a project's page on a phone, in a row to swipe through: phones 220px wide, desktop screens 300px.
// The frame classes set how far the row reaches past the page's padding.
function ShotRail({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: OpenAt }) {
  const t = useTranslations("gallery");
  return (
    <div className={`flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] ${look.frame}`} style={look.frameStyle}>
      {shots.map((shot, index) => (
        <button
          key={shot.label}
          type="button"
          aria-label={t("open", { label: shot.label })}
          onClick={() => onOpen(index)}
          className={`shrink-0 snap-start cursor-zoom-in ${shot.kind === "phone" ? "w-[220px]" : "w-[300px]"}`}
        >
          <ScreenSlot kind={shot.kind} label={shot.label} src={shot.src} sizes={SIZES.rail[shot.kind]} className={`w-full ${look.slot}`} style={look.slotStyle} />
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

// One desktop screen at a time, on the same backing as the phone screens: the track slides by whole screens, paged
// with the arrows or a sideways swipe; a tap opens the screen full screen. Vertical swipes still scroll the page.
function ShotCarousel({ shots, look, onOpen }: { shots: Shot[]; look: ShotLook; onOpen: OpenAt }) {
  const t = useTranslations("gallery");
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const near = useNearShots(current, shots.length);

  const go = (index: number) => setCurrent((index + shots.length) % shots.length);
  const arrow = "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75";

  return (
    <div className={`relative p-2 ${look.frame}`} style={look.frameStyle}>
      <div className={`overflow-hidden ${look.clip ?? "rounded-xl"}`}>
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
              onClick={() => !swiped.current && onOpen(index)}
              className="w-full shrink-0 cursor-zoom-in"
            >
              <ScreenSlot kind={shot.kind} label={shot.label} src={shot.src} sizes={SIZES.carousel} load={near(index)} className={`w-full select-none ${look.slot}`} style={look.slotStyle} />
            </button>
          ))}
        </div>
      </div>
      {shots.length > 1 && (
        <>
          <button type="button" aria-label={t("prev")} onClick={() => go(current - 1)} className={`${arrow} start-3`}>
            <ArrowBack size={18} />
          </button>
          <button type="button" aria-label={t("next")} onClick={() => go(current + 1)} className={`${arrow} end-3`}>
            <ArrowForward size={18} />
          </button>
          <div aria-hidden="true" className="absolute bottom-4 start-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/45 px-2 py-1.5 backdrop-blur-sm rtl:translate-x-1/2">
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
  onIndex: (index: number) => void;
  onClose: () => void;
};

// The full-screen view: the screens stand in a row and the row slides to the one shown, paged with the arrows (on
// screen and on the keyboard) or a swipe; closed with the cross, Escape or a tap beside the picture. A native
// <dialog>, so focus stays inside while it is open and comes back to the picture it was opened from.
function Lightbox({ name, shots, open, index, onIndex, onClose }: LightboxProps) {
  const t = useTranslations("gallery");
  const start = useRef<number | null>(null);
  // The row slides only once it is paged: the view opens straight on the tapped screen.
  const [paging, setPaging] = useState(false);
  // The card learns at once that the view is closed — and again from the dialog's own close event; twice is harmless.
  const finish = () => {
    setPaging(false);
    onClose();
  };
  const { dialog, stage, close } = useSheet(open, finish);
  const near = useNearShots(index, shots.length, open);

  if (shots.length === 0) return null;
  const step = (by: number) => {
    setPaging(true);
    onIndex((index + by + shots.length) % shots.length);
  };
  // "Forward" is to the left in a right-to-left page, for the arrow keys and the swipe alike.
  const forward = (towardsRight: boolean) => (towardsRight !== isRtl() ? 1 : -1);
  const control = SHEET_CONTROL;

  return (
    <dialog
      ref={dialog}
      aria-label={t("dialog", { name })}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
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
      className={SHEET_DIALOG}
    >
      <div ref={stage} className="flex h-full flex-col gap-4 p-4 md:p-8">
        <div className="flex w-full items-center justify-between">
          <span className="text-sm tabular-nums text-white/70">{t("counter", { n: index + 1, total: shots.length })}</span>
          <button type="button" aria-label={t("close")} onClick={close} className={`${control} inline-flex`}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center gap-3">
          {shots.length > 1 && (
            <button type="button" aria-label={t("prev")} onClick={() => step(-1)} className={`${control} hidden md:inline-flex`}>
              <ArrowBack size={20} />
            </button>
          )}
          <div className="min-w-0 flex-1 self-stretch overflow-hidden" onClick={(event) => event.target === event.currentTarget && close()}>
            <div
              className={`flex h-full ${paging ? "duration-(--motion-slide) ease-out motion-safe:transition-transform" : ""}`}
              style={{ transform: `translateX(calc(${index * 100}% * var(--slide-dir, -1)))` }}
            >
              {shots.map((shot, at) => (
                <div
                  key={shot.label}
                  aria-hidden={at !== index}
                  onClick={(event) => event.target === event.currentTarget && close()}
                  className="flex h-full w-full shrink-0 items-center justify-center px-1 [container-type:size]"
                >
                  <ScreenSlot
                    kind={shot.kind}
                    label={shot.label}
                    src={shot.src}
                    sizes="90vw"
                    load={near(at)}
                    className={`select-none rounded-3xl bg-[#1e2127] font-label text-[#9a9da3] ${
                      shot.kind === "phone" ? "h-[min(100cqh,calc(100cqw*844/390))]" : "w-[min(100cqw,calc(100cqh*1440/900))]"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
          {shots.length > 1 && (
            <button type="button" aria-label={t("next")} onClick={() => step(1)} className={`${control} hidden md:inline-flex`}>
              <ArrowForward size={20} />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
