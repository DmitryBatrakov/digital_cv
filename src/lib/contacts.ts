// Where to reach Dima, from his resume (Documents/Dima/CV). The phone is only in
// the resume itself, not on the pages.
export const CONTACTS = {
  email: "dmitrybatrakov24@outlook.com",
  github: "https://github.com/DmitryBatrakov",
  linkedin: "https://www.linkedin.com/in/dmitry-batrakov",
  // The resume: public/resume.pdf, the version Dima publishes. Shown in a window over the site; saved
  // under a name a recruiter can find later (the same name is in next.config.ts for the viewer's own save button).
  resume: "/resume.pdf",
  // Its page as a picture, from the same layout: what the window shows (a PDF in a frame is not scaled to the screen on
  // a phone). Made together with the PDF; 794×1123 at twice the pixels.
  resumePage: "/resume.png",
  resumeFileName: "Dmitry_Batrakov_CV.pdf",
} as const;
