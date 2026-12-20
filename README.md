# Praveen Portfolio

Motion and video portfolio for Praveen. The home page uses a white intro hero, then follows the same section flow as a studio site: showreel zoom, client marquee, manifesto, work carousel, services, process, notes, and contact.

## Run locally ./

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Media

Original masters live in `videos/`. Web-ready files are generated into `public/media/`:

- `full/` compressed playback files
- `loops/` muted preview loops
- `posters/` still frames

Re-encode after adding new masters:

```bash
npm run encode
```

Full-length files are served from `public/media` for local and simple hosting. For production, upload `public/media/full` to Cloudflare R2 or Bunny CDN and set `NEXT_PUBLIC_MEDIA_BASE` to that origin. Loops and posters can stay on the app host.

## Pages

- `/` home
- `/works` filterable work grid
