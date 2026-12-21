# Dmitry Batrakov — portfolio

My personal site as a full-stack developer: who I am, five products I built on my own, and how to reach me.

## What's inside

- **Two themes, two layouts.** The light theme ("Cards") and the dark theme ("Night") are separate layouts, not a
  colour swap. The first theme follows the device setting and is applied before the page paints, so the wrong one
  never flashes. Switching keeps you in the same part of the page.
- **Three languages.** English (default), Russian and Hebrew, with full right-to-left support for Hebrew. The language
  is part of the address: `/en`, `/ru`, `/he`.
- **Projects.** A card for each product on the home page and a page of its own: what it is, what it can do, the stack,
  and the next project.
- **Screenshots.** Phone and desktop screens at their real proportions, paged inside a card or opened full screen.
  They are placeholders for now.
- **Motion with a purpose.** Short transitions for opening cards and the gallery, with a calmer variant for reduced
  motion.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl, Vitest, ESLint. Every page is prerendered
in every language; the site needs no database or API of its own.

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Development server              |
| `npm run build`     | Production build                |
| `npm start`         | Serve the production build      |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript without emitting     |
| `npm test`          | Unit tests (Vitest)             |

## Structure

```
messages/                 en.json, ru.json, he.json — every word on the site
src/
  app/[locale]/           pages: home and projects/[id]
  features/
    home/                 home page, one folder per layout (cards, night)
    project-page/         a project's page in both layouts
    projects/             project data, screenshots gallery, helpers and their tests
  components/             shared pieces: icons, theme button, language menu
  i18n/                   languages, routing, message loading and their tests
  lib/                    theme switching, fonts, contacts
```

## Editing content

- **Texts** live only in `messages/<language>.json`. English is the reference: every catalogue has exactly its keys,
  and a test checks it.
- **A project's** links, status, stack, colours and number of screenshots live in
  `src/features/projects/lib/projects.ts`; its words live in `messages/*.json` under `project.<id>`.
