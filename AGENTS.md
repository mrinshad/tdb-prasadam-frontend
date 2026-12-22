# TDB Prasadam: development instructions

Shared by everyone working here, including Claude Code and Codex. Setup is in `README.md`; the branch, worktree and review workflow is in `docs/development.md`.

## Project

A frontend for pre-ordering prasadam at five Kerala temples, with a counter staff orders view. Strict TypeScript, React, Vite, Tailwind CSS, React Router, TanStack Query, Vitest and React Testing Library.

| Path | Contents |
| --- | --- |
| `src/api/` | In-memory mock API, its types, sample data and query hooks |
| `src/features/` | `catalogue`, `cart` and `orders` components and logic |
| `src/pages/` | One component per route, with its tests |
| `src/components/` | Layout, dialog, notices and other shared parts |
| `src/lib/` | Dates, money, validation, storage and language |
| `src/assets/` | Pictures; the README lists sizes and credits |

## Commands

`npm run dev`, `npm run typecheck`, `npm test`, `npm run build`. Before opening or updating a PR, `npm test` and `npm run build` must pass.

## Code

- Keep it simple. No new dependencies, abstractions or features without a clear need.
- All server data goes through `src/api/mockApi.ts` and the hooks in `queries.ts`. Never import `seed.ts` from the UI.
- The mock API fails about 10% of calls on purpose, to show the error and retry states. Do not "fix" this or hide it with automatic retries. Use `VITE_MOCK_FAILURE_RATE=0` to turn it off locally.
- The API validates everything before it changes orders or stock, and calculates totals itself. Keep the UI and API limits in step by sharing code, as `src/lib/validation.ts` does.
- Cart state uses Context and `useReducer`. Cart, chosen temple, language and the hidden guide persist in `localStorage`; orders and stock never do.
- Order filters and pagination live in the URL.
- Dates are `YYYY-MM-DD` strings in IST (`src/lib/dates.ts`). Prices are whole rupees.
- Every visible text and accessible name exists in English and Malayalam. Pass the English text to `t()` and add the Malayalam to `src/lib/language.tsx`; use `ml` where the word order differs.
- Catalogue, prices, counters and stock are sample data. Never present them as official, and never imply that payment was taken.

## Design and accessibility

- Use the colours, type and utilities in `src/index.css`. Do not add one-off colours or a second visual style. Lotus is for actions and selection only.
- Changes to the approved look need the maintainer's agreement first.
- Users may be new to websites: plain words, visible labels, large touch targets.
- Everything works by keyboard, with visible focus, and focus moves somewhere sensible when a control disappears. Announce loading, errors and results.
- Check 360px and desktop widths in both languages. No sideways page scrolling. Respect reduced motion.

## Tests

- Test behaviour through labels and roles, not implementation details.
- `src/test/setup.ts` removes mock latency and random failures. Use `failNextCalls()` to test errors.
- Do not weaken or delete a test to make a change pass.

## Working rules

- Stay within the agreed scope and preserve existing behaviour and other people's uncommitted work.
- Never commit to `main`, force-push or rewrite published history. Use small commits with descriptive messages, and keep merged branches.
- PRs follow `.github/pull_request_template.md` and are squash-merged after a person approves them.
- Agents do not approve their own work or invent reviews or test results. Report what was not checked.
- One agent edits a worktree at a time.
- Never commit credentials, personal settings, agent memory or absolute personal paths.
