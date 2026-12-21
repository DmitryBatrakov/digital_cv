import { getRequestConfig } from "next-intl/server";
import { asLocale, DEFAULT_LOCALE } from "./config";
import { loadMessages } from "./messages";

// The language of a request on the server: the [locale] of the address, or the default outside it.
export default getRequestConfig(async ({ requestLocale }) => {
  const locale = asLocale(await requestLocale) ?? DEFAULT_LOCALE;
  return { locale, messages: await loadMessages(locale) };
});
