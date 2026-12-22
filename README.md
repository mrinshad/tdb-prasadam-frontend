# TDB Prasadam

A frontend for pre-ordering prasadam at temples in Kerala and collecting it at a temple counter.

This is not an official Travancore Devaswom Board service. It runs on a simulated, in-memory API with sample data.

## Getting started

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | Type-check only |
| `npm test` | Run the automated tests |

## Mock API

`src/api/mockApi.ts` answers every call after 200–1000 ms and fails 10% of calls at random, so error handling is easy to see. Set `VITE_MOCK_FAILURE_RATE` (0 to 1) to change that:

```sh
VITE_MOCK_FAILURE_RATE=0 npm run dev
```

Orders and stock are kept in memory and reset when the page is reloaded.
