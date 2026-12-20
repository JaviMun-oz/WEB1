# PokéArchive

## Access the application

Node.js 24 LTS (24.15.0 or later within the 24.x series) and npm are recommended to run the application and its testing tools. From the `M6-PokeArchive` directory, run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

The application uses Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS. An internet connection is required to retrieve regional Pokédex data and Pokémon sprites.

To create and run a production build:

```sh
npm run build
npm run start
```

**Production URL:** <!-- Add Vercel deployment URL here if deployed. -->

## Core Features

PokéArchive is a Pokémon video game encyclopedia and regional Pokédex completion tracker. It contains 126 game entries, including 41 mainline titles and remakes and 85 spin-offs, covering nine generations and 17 platforms.

**Game catalogue**: Browse the complete archive or separate mainline and spin-off catalogues. Games can be searched by title and filtered by platform, release year, generation and subseries where applicable. Users can also change the sorting order. Search suggestions are retrieved from the application's own API.

**Game details**: Each game has a dedicated page displaying its cover, release year, platforms, category, description, source and related games. Mainline titles also include relevant generation and region information.

**Regional Pokédexes**: Mainline games display regional Pokédex listings retrieved from PokéAPI, showing each Pokémon's sprite, name, regional number and National Pokédex number. Games with multiple regional lists allow the user to switch between them. Spin-off pages remain informational.

**Completion tracker**: Users can mark Pokémon as caught or uncaught, search by name or number, filter by caught status and monitor their completion percentage. Progress is saved independently for each game using localStorage. Species shared between regional Pokédexes are counted only once in the combined game total.

**Tracker dashboard**: Displays games with recorded catches, their overall completion progress and links to their respective trackers. Progress may be reset after confirmation.

## Project Structure

**`src/app/`**: Contains the Next.js App Router structure, including the homepage, root layout, game catalogue, nested games layout, dynamic game pages, tracker dashboard and error handling pages.

**`src/app/api/`**: Contains the application's Route Handlers. These expose the game catalogue and normalized regional Pokédex data to client-side components.

**`src/components/`**: Contains reusable interface components, including the game catalogue, game cards, navigation, filter controls, regional Pokédex, completion tracker and progress dashboard.

**`src/data/`**: Contains the local game catalogue (`games.ts`), version-group-to-Pokédex mappings (`pokedexes.ts`) and a snapshot of regional species membership (`dex-species.json`).

**`src/hooks/use-progress.ts`**: Manages caught Pokémon, browser storage, synchronization and progress updates.

**`src/lib/`**: Contains shared logic for game lookup, catalogue filtering and sorting, related game recommendations and completion calculations.

**`src/server/`**: Contains server-only PokéAPI requests, data normalization and structured API error handling.

**`src/types/`**: Defines TypeScript types for games and Pokédex data.

**`src/app/globals.css`**: Defines the application's appearance and responsive layout, alongside Tailwind CSS utilities.

**`public/`**: Contains local game cover images and a fallback image.

**`tests/`**: Contains Vitest and React Testing Library tests for catalogue integrity, searching, API responses, completion calculations and tracker behaviour.

**`package.json`**: Defines dependencies and commands for development, building, linting, type checking and testing.

## Autopsy

### App Router and Dynamic Routes

Next.js uses the directory structure within `src/app/` to determine the application's routes. The root `layout.tsx` provides the header, footer and main content structure across the entire application. A second layout in `src/app/games/layout.tsx` provides shared navigation between the catalogue categories.

|Route|Purpose|
|-|-|
|`/`|Homepage, archive statistics and featured games|
|`/games`|Complete game catalogue|
|`/games/mainline`|Mainline game catalogue|
|`/games/spinoffs`|Spin-off game catalogue|
|`/games/\[slug]`|Dynamic game detail page|
|`/tracker`|Saved Pokédex completion dashboard|

Instead of creating a separate page for each of the 126 games, the dynamic route `\[slug]` uses its asynchronous `params` to obtain the requested game identifier. `findGameBySlug()` searches the catalogue by its unique slug. The resulting record determines the content and metadata of the page, including whether a regional Pokédex should be rendered. If the game does not exist, `notFound()` displays the custom not-found page.

### Server and Client Components

The application uses Server Components by default. The catalogue pages, layouts, game detail pages and `RegionalDex` component obtain or render information on the server. In particular, `RegionalDex` calls the server-side PokéAPI service and passes the normalized response to the interactive `Pokedex` component.

Client Components are used where interactivity or browser-specific APIs are necessary. `Filters` manages live search suggestions and user input. `Pokedex` manages the selected regional list, Pokémon filters, loading states and caught status. `Dashboard` displays the progress saved in the current browser, and `GameCover` uses image-error events to display fallback artwork. The games error boundary is also a Client Component so that the user can retry a failed page.

Keeping server-side data access separate from interactive components avoids sending unnecessary fetching logic to the browser. TypeScript types provide a consistent structure for the data passed between these components.

### Route Handlers

The application exposes two GET endpoints through the Next.js App Router:

|Endpoint|Purpose|
|-|-|
|`/api/games`|Returns catalogue entries matching search, filters and sorting parameters|
|`/api/pokedex/\[slug]`|Returns a game's normalized regional Pokédex data; accepts an optional `dex` parameter|

For example, `/api/games?scope=mainline\&year=2004` returns mainline game entries whose recorded release year is 2004. `/api/pokedex/scarlet?dex=kitakami` requests the Kitakami Pokédex for Pokémon Scarlet.

The routes are consumed by the application itself: the search controls request game suggestions from `/api/games`, while the tracker requests `/api/pokedex/\[slug]` when changing regional lists or retrying failed requests. The endpoints use GET because they only retrieve data; caught status is managed locally rather than through server-side mutations.

The catalogue and Pokédex handlers share logic with the Server Components instead of requiring Server Components to make HTTP requests to their own application.

### Asynchronous Operations and Data Transformation

The catalogue uses a local typed dataset. The `browse()` function normalizes search strings to make searches insensitive to case, accents and punctuation, then filters and sorts the catalogue based on the selected parameters.

For regional Pokédex information, `getPokedex()` uses the game's version group to determine its supported Pokédex identifiers. It asynchronously fetches the relevant PokéAPI resource using `fetch` and `async/await`. The response is validated and its `pokemon\_entries` array is transformed into simpler records containing the name, regional number, National Pokédex number and sprite URL. The normalized records are ordered by regional number. Invalid entries and duplicate species are rejected.

The initial regional list is retrieved on the server, while the `Suspense` boundary displays a loading message during the request. When changing lists, the client manages loading and error states while requesting the application's API. Search suggestions use a short delay and an `AbortController` to cancel requests that are no longer relevant.

### Error Handling and Caching

The server-side PokéAPI service includes an eight-second timeout using `AbortSignal.timeout()` and configures Next.js fetch revalidation for 24 hours, reducing repeated external requests. Failed or invalid upstream responses produce structured errors rather than incomplete Pokédex data.

Route Handlers return the following HTTP status codes where appropriate:

|Status|Meaning|
|-|-|
|`200`|Successful request|
|`400`|Invalid, unknown or repeated query parameter|
|`404`|Game not found|
|`422`|No regional Pokédex is mapped for the requested game|
|`500`|Unexpected internal error|
|`502`|Invalid or unsuccessful upstream response|
|`504`|Upstream request timed out|

The custom `not-found.tsx` handles nonexistent pages, while `src/app/games/error.tsx` provides a recoverable error boundary for the games section. The regional tracker also displays request errors and offers a retry button. Missing cover images have a local fallback.

### React State Management and Persistence

The interactive Pokédex component uses `useState` to manage its selected list, search term, caught-status filter, visible entry limit and request status. Changes to these values cause React to re-render the relevant interface without manually modifying the DOM.

The `useProgress()` hook uses `useSyncExternalStore` to subscribe to changes in the saved progress. Each game has an independent localStorage record, keyed by its slug. A Pokémon is identified by its National Pokédex number, allowing the same caught status to be shared between regional lists within a game without mixing progress between separate game editions.

Progress is loaded after hydration to avoid accessing browser storage during server rendering. The hook also handles storage events from other tabs, malformed saved data and unavailable browser storage. If persistence fails, progress can temporarily remain in memory and the user is warned that it may be lost after reloading.

The completion calculation uses sets of species identifiers. The caught count is determined by the intersection of saved identifiers and the relevant Pokédex membership. For combined game progress, the regional lists are merged into a set, ensuring overlapping species are counted only once. The dashboard uses the local membership snapshot to calculate totals without needing an external request for every game.

### Application Flow

The user opens the application and navigates to the game catalogue. Search and filter parameters determine the displayed entries, while the search suggestions are obtained through the catalogue Route Handler. Selecting an entry navigates to its dynamic game page, where the corresponding record is retrieved on the server.

If the selected title is a mainline game, its initial regional Pokédex is fetched and normalized on the server before being passed to the interactive tracker. The user can search for Pokémon, mark them as caught or uncaught and switch regional lists through the application's Pokédex API. Each change updates the browser's saved progress and the displayed completion statistics. The tracker dashboard reads the same saved progress to show completion across the user's started games.

Spin-off games use the same dynamic game page architecture but only display general information and related titles.

## Automated Testing

Vitest is used to test application logic and Route Handlers, while React Testing Library and its user-event utilities are used to test interactive components. External requests are mocked in the automated tests so that the suite does not depend on the availability of PokéAPI.

The five test suites cover:

* `catalogue.test.ts`: Game data integrity, duplicate slugs, local image references, filtering and sorting.
* `completion.test.ts`: Completion percentages, empty lists, duplicate species, overlapping lists and malformed progress.
* `routes.test.ts`: Successful API requests, parameter validation, missing games, response normalization, upstream failures and timeouts.
* `search.test.tsx`: Search suggestion requests and recovery from failed requests.
* `tracker.test.tsx`: Keyboard interaction, caught-status changes, persistence, independent game progress, filters, retries and progress reset confirmation.

Run the tests and additional checks with:

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

## Data Sources and Limitations

* Game information is stored locally, with source URLs included in individual game records.
* Regional Pokémon listings are retrieved from [PokéAPI](https://pokeapi.co/), with sprites from its [sprite repository](https://github.com/PokeAPI/sprites).
* The local catalogue includes placeholder covers for games without a local cover image.
* Regional Pokédex membership does not necessarily mean that every listed Pokémon is obtainable in a particular edition without trading, events or expansion content.
* Combined completion totals use a local Pokédex membership snapshot, which may need to be updated if PokéAPI changes its data.
* Progress is stored in the user's browser; it is not synchronized between devices and does not require an account or database.

PokéArchive is an unofficial educational project. Pokémon and associated images belong to their respective rights holders.



## Use of AI

<!-- Complete this section with the instructions given to Codex, supervision, errors discovered and how they were identified and corrected. -->

All code was completed by Codex's VS module. All testing was done by myself, and prompts were created with the help of ChatGPT and are listed below. Design decisions and the initial idea was created by me. I did not code any of the application myself.



Phase 1 – Foundation and game dataset



"Initialize a Next.js 16 application using TypeScript, Tailwind CSS and the App Router. Create a comprehensive dataset of mainline and spin-off Pokémon games, establish the project structure, and implement the homepage and nested layouts."



Phase 2 – Game encyclopedia



"Implement the game catalogue with search, filtering and sorting. Create dynamic game detail pages using the \[slug] route, displaying game information, related titles and appropriate error handling."



Phase 3 – PokéAPI integration and Route Handlers



"Integrate PokéAPI through server-side data fetching to retrieve regional Pokédex information. Implement custom Route Handlers consumed by the application, including response validation, caching and appropriate HTTP status codes."



Phase 4 – Pokédex completion tracker



"Implement an interactive Pokédex completion tracker with persistent localStorage progress, independent tracking for each game, search and filtering, completion calculations and an overview dashboard. Improve the application's responsive design and accessibility."



Phase 5 – Testing and validation



"Implement automated tests using Vitest and React Testing Library, covering application logic, API responses, user interactions and edge cases. Review the code quality and verify that the application passes linting, type checking and production build checks."



(All five prompts included additional requirements and implementation instructions, which have been omitted here for clarity.)



