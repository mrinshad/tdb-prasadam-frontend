# TDB Prasadam

A frontend for pre-ordering prasadam at temples in Kerala and collecting it at a temple counter.

This is not an official Travancore Devaswom Board service. It runs on a simulated, in-memory API with sample data.

## What it does

**Devotees** choose a temple, browse and search its prasadam, fill a cart, enter collection details and receive an order number.

**Counter staff** find orders by mobile number, collection date or status, and cancel confirmed ones.

Built with React, TypeScript, Vite, Tailwind CSS, React Router and TanStack Query, and tested with Vitest and React Testing Library.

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

Orders and stock are kept in memory and reset when the page is reloaded. The cart and chosen temple are kept in the browser's `localStorage`.

There is no staff sign-in: anyone can open the counter staff view. No payment is collected or simulated.

## Sample data

The five temples are real. Offerings, prices, pack sizes, counters, stock and orders are illustrative and are not verified official information.

Each item has a maximum quantity per order. The Aravana limit of 30 follows [a reported restriction at Sabarimala](https://www.newindianexpress.com/states/kerala/2026/Dec/16/sabarimala-restricts-aravana-sale-to-30-tins-per-person-over-alleged-misuse) announced on 16 December 2026. The other limits are assumptions. Limits apply to a single order, not to a person across several orders.

Other rules: one temple per order, collection today or later in Indian time, and only confirmed orders can be cancelled. Stock is a single count per item, not per date, and is not reserved while items are in a cart.

## Replacing pictures

The hero and prasadam pictures are temporary drawings. Every picture is set in `src/assets/images.ts`, which lists the suggested sizes. Add a file under `src/assets`, import it there, and the layouts crop it to fit.

## Pull requests

1. [Prasadam catalogue](https://github.com/mrinshad/tdb-prasadam-frontend/pull/1)
2. [Cart and collection details](https://github.com/mrinshad/tdb-prasadam-frontend/pull/2)
3. [Order confirmation](https://github.com/mrinshad/tdb-prasadam-frontend/pull/3)
4. [Counter staff orders](https://github.com/mrinshad/tdb-prasadam-frontend/pull/4)
5. [Redesign, mobile and accessibility](https://github.com/mrinshad/tdb-prasadam-frontend/pull/5)

## Asset credits

Temple photographs come from Wikimedia Commons and were cropped, resized and compressed. Adapted CC BY-SA images remain under their original licence.

| Temple | Photograph | Licence |
| --- | --- | --- |
| Sabarimala | [Vinayaraj](https://commons.wikimedia.org/wiki/File:Sabarimala_temple_during_Periyar_butterfly_survey_at_Sabarimala,_2014_(1).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Ettumanoor | [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:009242022_Ettumanoor_Mahadeva_temple,_Kottayam_Kerala_005.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Vaikom | [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:009262022_Vaikom_Mahadeva_temple_aerial_view,_Kottayam_Kerala_012.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Aranmula | [Prasanth C7](https://commons.wikimedia.org/wiki/File:Aranmula_Temple_View.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Chengannur | [Balaji Kasirajan](https://commons.wikimedia.org/wiki/File:Mahadeva_temple,_Chengannur_-_Entrance.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

The hero scene, prasadam drawings and temple roof are original. The typefaces are [Eczar](https://github.com/rosettatype/eczar) and [Anek Malayalam](https://github.com/EkType/Anek) (SIL Open Font License), and interface icons are from [Lucide](https://lucide.dev) (ISC).
