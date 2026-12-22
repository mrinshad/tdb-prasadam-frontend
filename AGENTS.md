# TDB Prasadam: working notes

Prasadam pre-order frontend. React, strict TypeScript, Vite, Tailwind, React Router, TanStack Query.

## Commands

- `npm run dev`, `npm run build`, `npm run typecheck`, `npm test`

## Rules

- Keep it simple. No new dependencies, abstractions or features without a clear need.
- `src/api/` is an in-memory mock. All server data goes through its functions; never import `seed.ts` from the UI.
- Catalogue, prices, counters and stock are sample data. Never present them as official, and never imply payment was taken.
- Cart uses Context and `useReducer`; cart and selected temple persist in `localStorage`. Orders and stock never do.
- Order filters and pagination live in the URL.
- Dates are `YYYY-MM-DD` strings in IST (`src/lib/dates.ts`). Prices are whole rupees.
- Users may be new to websites: plain words, visible labels, large touch targets, keyboard access, visible focus.
- Tests cover behaviour through labels and roles. `src/test/setup.ts` removes mock latency and failures; use `failNextCalls()` to test errors.

## Git

- Never commit to `main`. One branch and PR per milestone, small commits with descriptive messages.
- PRs use `.github/pull_request_template.md`, get a line-level review, and are squash-merged. Keep the branches.
