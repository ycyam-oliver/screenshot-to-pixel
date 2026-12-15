# Screenshot to Pixel

Implement exactly the screenshot and nothing else

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploying to Vercel

This is a plain Vite + React single-page app with React Router for client-side routing
(`/`, `/app`, `/auth` for sign-in, `/signup` for sign-up; `/sign-in` and `/sign-up` redirect there).

- Build: `npm run build` (runs `vite build`) writes static files to `dist/`.
- `vercel.json` rewrites every path to `index.html`, so deep links like `/app` load the SPA and
  the router takes over in the browser.
- In Vercel → Project → Settings → Environment Variables, add `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_PUBLISHABLE_KEY` with the same values as `.env`, then redeploy.
