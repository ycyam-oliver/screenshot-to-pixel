# Screenshot to Pixel

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/191967cf-7c69-4de3-b0c7-a2e0317b7504).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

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
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the Vercel project if they are
  not provided by `.env`.
