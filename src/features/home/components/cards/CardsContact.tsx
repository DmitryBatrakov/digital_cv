import { useTranslations } from "next-intl";
import { ArrowForward } from "@/components/icons";
import { ResumeButton } from "@/components/ResumeButton";
import { CONTACTS } from "@/lib/contacts";
import { resumeAvailable } from "@/lib/resume";

// Contacts on a dark card: rows with arrows on a phone, pills on a desktop.
export function CardsContact() {
  const t = useTranslations("contact");
  const links = [
    { href: `mailto:${CONTACTS.email}`, label: CONTACTS.email, primary: true },
    { href: CONTACTS.github, label: "GitHub", primary: false },
    { href: CONTACTS.linkedin, label: "LinkedIn", primary: false },
  ];
  const row = (primary: boolean) =>
    `flex min-h-14 w-full items-center justify-between gap-4 border-b border-cards-edge/60 text-start text-base transition-opacity hover:opacity-80 md:min-h-0 md:rounded-full md:border md:px-5 md:py-3 md:text-[15px] ${
      primary ? "md:border-white md:bg-white md:font-medium md:text-cards-ink" : "md:border-cards-edge"
    }`;
  return (
    <footer id="cards-contact" data-reveal="up" className="flex scroll-mt-4 flex-col gap-4 rounded-[28px] bg-cards-ink px-6 py-7 text-white md:gap-7 md:rounded-[32px] md:p-[clamp(32px,5vw,72px)]">
      <h2 className="text-[32px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[clamp(36px,5vw,64px)]">{t("title")}</h2>
      <ul className="flex flex-col border-t border-cards-edge/60 md:flex-row md:flex-wrap md:gap-2.5 md:border-0">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={row(link.primary)}>
              {link.label}
              <ArrowForward className="md:hidden" />
            </a>
          </li>
        ))}
        <li>
          <ResumeButton available={resumeAvailable()} className={row(false)}>
            {t("resume")}
            <ArrowForward className="md:hidden" />
          </ResumeButton>
        </li>
      </ul>
    </footer>
  );
}
