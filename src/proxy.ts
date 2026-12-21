import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// An address without a language (the bare domain, an old link) is sent on to one with it.
export default createMiddleware(routing);

export const config = {
  // Everything but Next's own files, the API and files with an extension (icons, images).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
