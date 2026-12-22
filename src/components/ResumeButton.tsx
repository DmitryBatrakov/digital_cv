"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowDown } from "@/components/icons";
import { SHEET_CONTROL, SHEET_DIALOG, useSheet } from "@/components/useSheet";
import { CONTACTS } from "@/lib/contacts";

type Props = { available: boolean; className: string; children: React.ReactNode };

// "Resume (PDF)": opens the resume in a window over the site, sliding up like the screenshot gallery (decided by Dima
// on 22.12.2026), with "Download" and "Close". The window shows the page as a picture fitted to the width and
// scrolled, on a sheet of its own proportions held from the start, with the gallery's sweep until it arrives: nothing
// moves as it loads. "Download" gives the PDF. Until the file is published, the window says the resume is coming.
export function ResumeButton({ available, className, children }: Props) {
  const t = useTranslations("resume");
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const { dialog, stage, close } = useSheet(open, () => setOpen(false));

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={t("title")}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={SHEET_DIALOG}
      >
        <div ref={stage} className="flex h-full flex-col gap-4 p-4 md:p-8" onClick={(event) => event.target === event.currentTarget && close()}>
          <div className="mx-auto flex w-full max-w-[900px] items-center justify-between gap-3">
            <h2 className="text-[15px] font-medium text-white/80">{t("title")}</h2>
            <div className="flex items-center gap-2">
              {available && (
                <a
                  href={CONTACTS.resume}
                  download={CONTACTS.resumeFileName}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#0b0c0e] transition-[opacity,scale] duration-(--motion-press) ease-out hover:opacity-85 active:scale-[0.97]"
                >
                  <ArrowDown size={16} />
                  {t("download")}
                </a>
              )}
              <button type="button" aria-label={t("close")} onClick={close} className={`${SHEET_CONTROL} inline-flex`}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          {available ? (
            <div className="-mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 md:-mx-8 md:px-8" onClick={(event) => event.target === event.currentTarget && close()}>
              <div className={`relative mx-auto aspect-[794/1123] w-full max-w-[900px] overflow-hidden rounded-2xl bg-white ${ready ? "" : "shot-loading"}`}>
                {open && (
                  <Image
                    src={CONTACTS.resumePage}
                    alt={t("page")}
                    fill
                    sizes="(min-width: 964px) 900px, 100vw"
                    onLoad={() => setReady(true)}
                    className="z-[1] object-cover"
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 items-center justify-center" onClick={(event) => event.target === event.currentTarget && close()}>
              <p className="text-center text-base text-white/70">{t("soon")}</p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
