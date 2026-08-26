# MovieForge

A single-page React app that showcases a fake movie store with realistic, on-demand generated movie data, animated canvas trailers, and infinite/paginated browsing. Built to consume the [MovieForge API](../MovieForge.Api).

## Tech Stack

- **React 19** + **Vite**
- **lucide-react** — icons
- **JSZip** — client-side ZIP export of trailer clips
- Native **Canvas API** + **MediaRecorder** — trailer rendering and export

## Features

- **Toolbar**: language/region, seed (custom or random, 48-bit+), average likes and reviews per movie — all update data live, no submit button needed
- **Table View** with pagination and an expandable row (modal) showing trailer, cast, likes, and reviews
- **Gallery View** with infinite scroll
- Likes and reviews are **hidden by default** and expand on demand
- Fully seeded, reproducible **canvas-rendered trailers** — camera pan/zoom, rotating light rays, animated title, playable with audio
- **Export Page as ZIP** — records the current page's trailers as `.webm` files
- Changing seed, locale, likes, or reviews resets pagination/scroll but keeps unrelated data (e.g. changing likes never changes the title or cast)

## Project Structure

```
src/
├── components/
│   ├── Toolbar/
│   ├── TableView/
│   ├── GalleryView/
│   ├── Pagination/
│   └── VideoModal/
├── hooks/
│   └── useInfiniteScroll.js
├── services/
│   └── api.js            # backend fetch layer
├── utils/
│   ├── trailerRenderer.js  # canvas trailer drawing
│   └── exportTrailers.js   # ZIP export via MediaRecorder
└── App.jsx
```

## Getting Started

### Prerequisites
- Node.js 18+

### Run locally
```bash
git clone <this-repo-url>
cd movieforge-frontend
npm install
npm run dev
```

App runs at `http://localhost:5173` by default.

### Configuration
Set the backend URL in `.env`:
```
VITE_API_BASE_URL=http://localhost:5203
```

### Scripts
| Command           | Description              |
|--------------------|--------------------------|
| `npm run dev`      | Start dev server          |
| `npm run build`    | Production build          |
| `npm run preview`  | Preview production build  |
| `npm run lint`     | Lint with oxlint          |

## Backend

This app requires the [MovieForge API](../MovieForge.Api) to be running — all movie data is generated server-side.

## License

Built as part of an internship assignment (Itransition).
