# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
# HACKWEB

## Deployment (two Vercel projects from this repo)

1. **Backend project.** Import this repo and set Root Directory to `server`. Add the environment variable `NEON_DB` (Production). Deploy, then open `/api/health` on its URL and check that it answers.
2. **Database.** Only for a new, empty database: run `npm --prefix server run db:setup` once from your computer.
3. **Link them.** In `vercel.json`, replace `REPLACE-WITH-BACKEND-URL.example.com` with the backend's domain. In `index.html`, replace `REPLACE-WITH-SITE-URL.example.com` (two places) with the frontend's domain. Commit and push.
4. **Frontend project.** Import this repo again and keep Root Directory as the repo root. The framework is Vite and it needs no environment variables.
5. **Check.** Open every page, refresh on `/register`, then send one test registration and delete its row in Neon.

Environment variables: `NEON_DB` (backend only). `PORT` is optional and only for local use. Never add `NEON_DB` to the frontend project.

To close registration, set `REGISTRATION_OPEN` to `false` in `server/src/registrationOpen.ts` and redeploy both projects.
