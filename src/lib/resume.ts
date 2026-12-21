import { existsSync } from "node:fs";
import { join } from "node:path";
import { CONTACTS } from "./contacts";

// Whether the resume file is on the site yet (public/resume.pdf, the version Dima publishes). Checked when the pages
// are built: until the file is there, the resume window says it is coming instead of showing an empty frame.
export function resumeAvailable(): boolean {
  return existsSync(join(process.cwd(), "public", CONTACTS.resume));
}
