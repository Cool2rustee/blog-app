# Blog Application

A simple blog built with **React**, **TanStack Query**, and — in two versions of the same site — **React Router** and **TanStack Router**.

| Version | URL |
| --- | --- |
| React Router | `/` |
| TanStack Router | `/tanstack/` |

**Live demo:** _add your Vercel/Netlify URL here_
**Repository:** _add your GitHub URL here_

## Features

- **Home page:** card grid of posts (title, excerpt, author, date, reading time); the whole card is a link; "Load more posts" button
- **Detail page** (`/posts/:id`): full post content, built from the post text (paragraphs, reading time, tags, optional image)
- **Create posts** (`/posts/new`): validated form that saves to the API, then opens the new post
- **Navigation:** Home link in the header on every page, plus a Back button (previous page)
- **404 page** for unknown routes; a "Post not found" message for missing posts
- **Error Boundary** that catches failed loads and render errors, with a "Try again" button
- **Suspense + lazy loading:** every page is its own JavaScript file, loaded on first visit
- Responsive and accessible (semantic HTML, labels, skip link, focus management, keyboard friendly)

## Screenshots

_Add screenshots to a `docs/` folder and link them here:_

```md
![Home page](docs/home.png)
![Post page](docs/post.png)
```

## Getting started

Requires [Node.js](https://nodejs.org) 20+.

```bash
git clone <your-repo-url>
cd blog-app
npm install
npm run dev
```

Open http://localhost:5173 (React Router) or http://localhost:5173/tanstack/ (TanStack Router).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Preview the production build |

## How it is organised

```
src/
  shared/            code used by BOTH versions
    api.js           all API calls
    hooks.js         TanStack Query hooks
    routing.jsx      small adapter so shared pages work with either router
    components/      AppShell (Suspense + Error Boundary), PostCard, ...
    pages/           Home, PostDetail, CreatePost, NotFound (lazy-loaded)
  react-router/      route definitions + entry for the React Router version
  tanstack-router/   route definitions + entry for the TanStack Router version
```

Decisions:

- **One set of pages, two routers.** Pages never import a router directly. Each version passes its `Link`, navigate and current-path helpers through `routing.jsx`, so there is no duplicated page code.
- **TanStack Query with Suspense** (`useSuspenseQuery`): components just use the data. `<Suspense>` shows the loader and the Error Boundary shows failures, so no `isLoading` checks.
- **Lazy loading:** pages use `React.lazy`, so each is downloaded only when visited.
- Post text is rendered as plain text split into paragraphs (no raw HTML), which avoids XSS.
- Styling: Tailwind CSS v4. Icons: Lucide.

## API

Base URL: `https://api.oluwasetemi.dev` (docs: https://api.oluwasetemi.dev/reference). No login is needed.

| Method | Path | Used for |
| --- | --- | --- |
| GET | `/posts?page=&limit=` | Home page list (9 per page) |
| GET | `/posts/:id` | Detail page |
| POST | `/posts` | Create a post (`title` and `content` required; `excerpt`, `author`, `category`, `tags`, `featuredImage`, `status` optional) |

Use a different API by creating a `.env` file with `VITE_API_URL=https://...`.

## Deployment

**Vercel:** import the repo at vercel.com/new, keep the detected Vite settings, click Deploy. `vercel.json` makes page refreshes and deep links work for both versions.

**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` does the same job.

## Known issues / limitations

- The API is shared and public, so the list also contains posts made by other people.
- No edit or delete, and no user accounts.
- The Back button uses browser history; on a page opened directly it goes home.

## Future improvements

- Edit and delete posts, search and category filters
- Markdown rendering for post content
- Automated tests
