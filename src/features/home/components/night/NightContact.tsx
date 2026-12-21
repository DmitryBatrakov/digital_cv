import { useTranslations } from "next-intl";
import { ArrowForward } from "@/components/icons";
import { ResumeButton } from "@/components/ResumeButton";
import { CONTACTS } from "@/lib/contacts";
import { resumeAvailable } from "@/lib/resume";

// Contacts: rows with arrows on a phone, one line of links on a desktop.
export function NightContact() {
  const t = useTranslations("contact");
  const footer = useTranslations("footer");
  const links = [
    { href: `mailto:${CONTACTS.email}`, label: CONTACTS.email, mono: true },
    { href: CONTACTS.github, label: "GitHub", mono: false },
    { href: CONTACTS.linkedin, label: "LinkedIn", mono: false },
  ];
  const row = (mono: boolean) =>
    `flex min-h-14 w-full items-center justify-between gap-4 border-b border-night-line text-start text-base text-night-ink transition-colors hover:text-lime md:min-h-0 md:border-0 md:py-3 md:font-label md:text-sm md:text-lime ${mono ? "font-label text-sm" : ""}`;
  return (
    <footer id="night-contact" data-reveal="up" className="flex scroll-mt-4 flex-col gap-6 pb-12 pt-16 md:pb-16 md:pt-24">
      <div className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8">
        <h2 className="font-display text-[34px] font-semibold leading-[1.05] md:text-[clamp(36px,5vw,64px)]">{t("title")}</h2>
        <ul className="flex flex-col border-t border-night-line md:flex-row md:flex-wrap md:gap-x-7 md:border-0">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={row(link.mono)}>
                {link.label}
                <ArrowForward className="text-lime md:hidden" />
              </a>
            </li>
          ))}
          <li>
            <ResumeButton available={resumeAvailable()} className={row(false)}>
              {t("resume")}
              <ArrowForward className="text-lime md:hidden" />
            </ResumeButton>
          </li>
        </ul>
      </div>
      <span className="font-label text-xs text-night-muted">{footer("copyright", { year: new Date().getFullYear() })}</span>
    </footer>
  );
}
