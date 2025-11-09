# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Deploying to Vercel

Quick checklist to deploy this Vite React app to Vercel:

- Create a new Vercel project and connect your repository.
- Environment variables (optional but recommended):
	- `VITE_API_BASE` — the base URL of your backend API (e.g. `https://api.example.com`). If omitted the app uses relative URLs and calls the same origin.
	- `VITE_REQUEST_TIMEOUT` — request timeout in milliseconds (default `5000`).
	- `VITE_DEBUG` — set to `true` to enable debug logging in the browser console (default `false`).
- Build Command: `npm run build`
- Output Directory: `dist`

Vercel will run `npm run build` and serve the `dist` folder. A `vercel.json` file is provided that rewrites routes to `index.html` so React Router (BrowserRouter) works correctly for client-side routes.

To test locally:

```
npm install
npm run build
npm run preview
```

If you need API proxy behavior during development, run the backend locally or configure Vercel Serverless Functions / rewrites depending on your architecture.
