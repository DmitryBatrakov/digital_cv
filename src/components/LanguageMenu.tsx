"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { LOCALE_CODES, LOCALE_NAMES, LOCALES, type Locale } from "@/i18n/config";
import { Link, usePathname } from "@/i18n/navigation";

type Props = {
  // The look of the button and the list in each theme; the behaviour is the same.
  buttonClassName: string;
  listClassName: string;
  itemClassName: string;
  currentClassName: string;
};

// One button with the current language's code; it opens a list of the three codes, each a link to the same page in
// that language. The list is exactly as wide as the button (decided by Dima on 21.12.2026).
export function LanguageMenu({ buttonClassName, listClassName, itemClassName, currentClassName }: Props) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        className={buttonClassName}
        aria-expanded={open}
        aria-label={t("language", { name: LOCALE_NAMES[locale] })}
        onClick={() => setOpen((value) => !value)}
      >
        {LOCALE_CODES[locale]}
      </button>
      {open && (
        <ul className={listClassName}>
          {LOCALES.map((item) => (
            <li key={item}>
              <Link
                href={pathname}
                locale={item}
                lang={item}
                aria-label={LOCALE_NAMES[item]}
                aria-current={item === locale ? "true" : undefined}
                className={`${itemClassName} ${item === locale ? currentClassName : ""}`}
                onClick={() => setOpen(false)}
              >
                {LOCALE_CODES[item]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
