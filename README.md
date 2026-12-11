# $NBL · Nabeel Khayal

Portfolio site built as a token page. Next.js (App Router), no UI libraries. All motion is plain CSS.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Edit

- `app/content.js`: the page markup (copy, numbers, links).
- `app/globals.css`: colours and every animation.
- Replace `[YOUR EMAIL]` and `[LINKEDIN URL]` in `app/content.js` before going live.

## Notes

- The access-code intro plays once per browser session. "Skip intro" ends it.
- Everything stops moving for visitors who turn on reduced motion.
- Scroll reveals and the top progress bar use CSS scroll timelines (Chrome, Edge, Safari). Other browsers show the content without that motion.
