# TDB Prasadam

A frontend for pre-ordering prasadam at temples in Kerala and collecting it at a temple counter.

This is not an official Travancore Devaswom Board service. It runs on a simulated, in-memory API with sample data.

## What it does

**Devotees** choose a temple, browse and search its prasadam, fill a cart, enter collection details and receive an order number.

**Counter staff** find orders by mobile number, collection date or status, and cancel confirmed ones.

Every page is available in English and Malayalam, on phones and larger screens, and works with a keyboard.

Built with React, TypeScript, Vite, Tailwind CSS, React Router and TanStack Query, and tested with Vitest and React Testing Library.

## Getting started

Requires Node.js 22.12 or newer, with npm.

```sh
git clone https://github.com/mrinshad/tdb-prasadam-frontend.git
cd tdb-prasadam-frontend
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

> **The errors you see are on purpose.** About 1 in 10 requests fails at random, so that the error messages, "Try again" buttons and recovery steps can be seen in use. "We could not reach the prasadam service. Please try again." is one of these simulated errors, not a fault in the app. Press **Try again** to continue. Your cart and form entries are kept.

`src/api/mockApi.ts` also waits 200–1000 ms before each answer, so that the loading states can be seen. Set `VITE_MOCK_FAILURE_RATE` (0 to 1) to change how often requests fail. To turn the simulated errors off:

```sh
VITE_MOCK_FAILURE_RATE=0 npm run dev
```

Orders and stock are kept in memory and reset when the page is reloaded. The cart, chosen temple and language are kept in the browser's `localStorage`.

There is no staff sign-in: anyone can open the counter staff view. No payment is collected or simulated.

## Sample data

The five temples are real. Offerings, prices, pack sizes, counters, stock and orders are illustrative and are not verified official information.

Each item has a maximum quantity per order. The Aravana limit of 30 follows [a reported restriction at Sabarimala](https://www.newindianexpress.com/states/kerala/2026/Dec/16/sabarimala-restricts-aravana-sale-to-30-tins-per-person-over-alleged-misuse) announced on 16 December 2026. The other limits are assumptions. Limits apply to a single order, not to a person across several orders.

Other rules: one temple per order, collection today or later in Indian time, and only confirmed orders can be cancelled. Stock is a single count per item, not per date, and is not reserved while items are in a cart.

The Malayalam text has not been checked by a professional translator.

## Development

[docs/development.md](docs/development.md) describes the branch, worktree and review workflow, and [AGENTS.md](AGENTS.md) the coding conventions.

The work was delivered in five pull requests:

1. [Prasadam catalogue](https://github.com/mrinshad/tdb-prasadam-frontend/pull/1)
2. [Cart and collection details](https://github.com/mrinshad/tdb-prasadam-frontend/pull/2)
3. [Order confirmation](https://github.com/mrinshad/tdb-prasadam-frontend/pull/3)
4. [Counter staff orders](https://github.com/mrinshad/tdb-prasadam-frontend/pull/4)
5. [Storefront design, mobile, accessibility and Malayalam](https://github.com/mrinshad/tdb-prasadam-frontend/pull/5)

## Asset credits

Temple photographs come from Wikimedia Commons and were cropped, resized and compressed. Adapted CC BY-SA images remain under their original licence.

| Temple | Photograph | Licence |
| --- | --- | --- |
| Sabarimala | [Vinayaraj](https://commons.wikimedia.org/wiki/File:Sabarimala_temple_during_Periyar_butterfly_survey_at_Sabarimala,_2014_(1).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Ettumanoor | [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:009242022_Ettumanoor_Mahadeva_temple,_Kottayam_Kerala_005.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Vaikom | [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:009262022_Vaikom_Mahadeva_temple_aerial_view,_Kottayam_Kerala_012.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Aranmula | [Prasanth C7](https://commons.wikimedia.org/wiki/File:Aranmula_Temple_View.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Chengannur | [Balaji Kasirajan](https://commons.wikimedia.org/wiki/File:Mahadeva_temple,_Chengannur_-_Entrance.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

The prasadam pictures and the hero dish are original 3D renders made for this project. They are temporary stand-ins, not photographs of what the temples serve. The lotus mark is an original drawing.

The typefaces are [Onest](https://github.com/googlefonts/onest) for Latin and [Anek Malayalam](https://github.com/EkType/Anek) for Malayalam (both SIL Open Font License). Interface icons are from [Lucide](https://lucide.dev) (ISC).

### Replacing the temporary pictures

Keep the file name, or change the import next to it.

| Picture | Location | Size |
| --- | --- | --- |
| Hero dish | `src/assets/hero/uruli.webp` | Transparent cutout, about 1400 px wide |
| Prasadam | `src/assets/prasadam/`, listed in `ProductImage.tsx` | 5:4, at least 720 × 576 |
| Temples | `src/assets/temples/`, listed in `templePhotos.ts` with the point to keep in view | At least 800 × 450 |

The ordering guide reuses the laddu picture.
