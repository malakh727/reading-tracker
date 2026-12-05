# 📖 Reading Tracker

A modern reading tracker for books, articles, and more — built with Next.js.

**Live demo:** coming soon — see [DEPLOY.md](DEPLOY.md)

<img width="1833" height="892" alt="image" src="https://github.com/user-attachments/assets/a38447ec-95a9-4de6-82ca-b73f8413bbbb" />


## Features

- Track any reading: books, articles, or anything else
- Book title lookup via Open Library (auto-fills cover, author, year)
- Personal shelves: Want to Read / Currently Reading / Finished
- Star ratings and notes per reading
- Progress tracking: pages read / total pages (with % bar), words read, hours spent — all user-input
- Aggregate reading stats on the dashboard: total hours, pages, and words across all readings
- Duplicate detection when adding the same book twice
- Fully client-side with localStorage persistence

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Zustand (state management + localStorage persistence)
- Tailwind CSS v4
- Open Library API (book metadata, free, no key required)
- Axios

## Key Concepts

- Component-based architecture
- Global state with Zustand persist middleware
- External API integration (Open Library)
- Hydration-safe client store access
- Static export (no server), with the detail page reading its id from the query string

## Screenshots

<img width="1833" height="892" alt="image" src="https://github.com/user-attachments/assets/8343e8c4-a563-47cc-a596-1efcaf9b1488" />

<img width="1833" height="892" alt="image" src="https://github.com/user-attachments/assets/5b332956-43e2-42a2-a107-99818979ead8" />


## Deployment

The app is a fully static site. `npm run build` uses Next.js static export (`output: "export"`) and writes plain HTML/CSS/JS to `out/`. It is meant for **Cloudflare Pages** (Free plan) through the dashboard's Git integration:

- Framework preset: **Next.js (Static HTML Export)**
- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NODE_VERSION=24`

Step-by-step setup, checks, and known limits are in [DEPLOY.md](DEPLOY.md). To preview a build locally, run `npx wrangler pages dev out` (`npm run start` does not work with a static export).

## Project Structure

```
app/
  _components/   shared UI components
  _lib/          types, utilities, API wrappers
  _store/        Zustand store
  readings/      list (/readings), add form (/readings/new),
                 detail (/readings/view?id=<id>)
  shelves/       shelves grouped by status
```
