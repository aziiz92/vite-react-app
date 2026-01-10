# Vite + React + TypeScript (SPA Starter)

Scalable single-page app starter built on:

- React Router (`react-router`)
- Context-first app state (Auth + App UI)
- Fetch-based API client (no axios)
- TanStack Query (`@tanstack/react-query`) for server state (lists, caching, refetch)
- React Hook Form + Zod for forms and validation
- Tailwind CSS (no big UI library)

## Quickstart

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Project Structure

```text
src/
  app/
    providers/        # global providers (Query/Auth/UI)
    routes/           # router + route guards
    layouts/          # app shell layout
  features/
    auth/             # login page + auth API (mock by default)
    dashboard/
    users/            # list page (TanStack Query)
    settings/
  shared/
    api/              # fetch client + errors + storage helpers
    components/       # minimal reusable UI (Button/Input/Card)
    hooks/            # shared hooks
    utils/            # small utilities (cn, sleep, etc)
  styles/
    globals.css
```

## Auth (Context-first)

- Provider: `src/app/providers/AuthProvider.tsx`
- Token storage (used by API client): `src/shared/api/storage.ts`
- Login page: `src/features/auth/LoginPage.tsx`

Auth state is managed via `useReducer` and persisted in `localStorage` under `auth_token`.

## API Client (fetch)

- Client: `src/shared/api/client.ts`
- Errors: `src/shared/api/errors.ts`

`apiFetch()`:
- Uses `import.meta.env.VITE_API_URL` as a base URL (defaults to `""`)
- Adds JSON headers by default
- Injects `Authorization: Bearer <token>` using the storage helper
- Throws a typed `{ status, message, details? }` error for non-2xx responses

## Mocks vs. Real Endpoints

By default (when `VITE_API_URL` is empty), auth and users APIs run against local mocks:
- `src/features/auth/auth.api.ts`
- `src/features/users/users.api.ts`

To use real endpoints, set `VITE_API_URL` and replace the mock implementations with calls to your backend.

### `VITE_API_URL`

Create a `.env` file:

```bash
VITE_API_URL=https://api.example.com
```
