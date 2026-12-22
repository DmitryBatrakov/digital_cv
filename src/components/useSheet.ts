"use client";

import { useEffect, useRef } from "react";

// A full-screen <dialog> that slides up from the bottom over a dark ground fading in, and back down — quicker — when
// closed: the screenshot gallery and the resume. Played from script (Web Animations) so it is the same in every
// browser; values follow the motion tokens in globals.css. With reduced motion the view fades instead of sliding.
const SHEET_ENTER = 420;
const SHEET_EXIT = 280;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const GROUND = ["rgb(11 12 14 / 0)", "rgb(11 12 14 / 0.94)"];

function sheetFrames(entering: boolean): Keyframe[] {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const away = reduced ? { opacity: 0 } : { transform: "translateY(100%)" };
  const shown = reduced ? { opacity: 1 } : { transform: "none" };
  return entering ? [away, shown] : [shown, away];
}

// `open` shows the dialog with the slide; `close` slides it away, closes it and then calls `onClosed`. The dialog's own
// close event (Escape is turned into `close` by the caller) should call `onClosed` too: twice is harmless.
export function useSheet(open: boolean, onClosed: () => void) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element || element.open) return;
    element.showModal();
    const timing = { duration: SHEET_ENTER, easing: EASE_OUT };
    element.animate({ backgroundColor: GROUND }, timing);
    stage.current?.animate(sheetFrames(true), timing);
  }, [open]);

  const close = () => {
    const element = dialog.current;
    if (!element?.open || closing.current) return;
    closing.current = true;
    const timing = { duration: SHEET_EXIT, easing: EASE_OUT, fill: "forwards" as const };
    const ground = element.animate({ backgroundColor: [...GROUND].reverse() }, timing);
    const sheet = stage.current?.animate(sheetFrames(false), timing);
    // Closed when the slide ends, or after its time in a tab that does not draw (a background tab).
    const done = Promise.race([ground.finished, new Promise((resolve) => setTimeout(resolve, SHEET_EXIT + 80))]);
    done.finally(() => {
      element.close();
      ground.cancel();
      sheet?.cancel();
      closing.current = false;
      onClosed();
    });
  };

  return { dialog, stage, close };
}

// The dialog's own look: the whole screen, the dark ground, nothing scrolls behind or inside it. Clipped, not hidden:
// a hidden overflow can still be scrolled by the browser, and Safari did so on opening, to show the focused button while
// the sheet was below the screen, which threw the sheet up by half a screen and back.
export const SHEET_DIALOG =
  "m-0 h-dvh max-h-none w-screen max-w-none overflow-clip overscroll-contain bg-[rgb(11_12_14/0.94)] p-0 text-white backdrop:bg-transparent";

// A round button on the dark ground (close, arrows). Its display is left to the caller.
export const SHEET_CONTROL =
  "size-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,scale] duration-(--motion-press) ease-out hover:bg-white/20 active:scale-[0.94]";
