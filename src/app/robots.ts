import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The whole site is open to search: it exists to be found.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
