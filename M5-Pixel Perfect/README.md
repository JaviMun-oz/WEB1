\# PokéLens AR



\## Access the application



Node.js and npm are required in order to run the application.



From the `M5-Pixel Perfect` directory, run:



```sh

npm install

npm run dev

```



Open the local URL printed by Vite in your browser (usually `http://localhost:5173/`).



The application uses vanilla JavaScript, Vite and Tailwind CSS v4.



\## Core Features



This application is a promotional landing page for PokéLens AR, a fictional pair of augmented reality glasses that allow users to discover and interact with Pokémon in their surroundings.



\*\*Product Showcase\*\*: Introduces the fictional product through an illustration of the glasses, accompanied by information about their purpose and features.



\*\*Product Features\*\*: Presents the different capabilities of the glasses, including real-time Pokémon encounters, gesture-based catching, companion mode and a living Pokédex.



\*\*Pokémon Encounters\*\*: Displays examples of Pokémon that users could encounter in different environments, including Pikachu, Eevee and Bulbasaur.



\*\*Responsive Design\*\*: The layout adapts to different screen sizes, changing the arrangement of content, navigation, typography and spacing.



\*\*Dark Mode\*\*: The user may switch between light and dark mode using the button located in the navigation bar. The selected theme is saved using `localStorage`, allowing the application to remember the user's preference.



\*\*Navigation\*\*: Users can navigate between the different sections of the landing page. On smaller screens, the navigation is replaced by an expandable menu.



\## Project Structure



\*\*index.html\*\*: Provides the HTML document, the root element into which the landing page is rendered, and the initial theme detection script.



\*\*src/main.js\*\*: Contains the landing page's HTML structure, Pokémon encounter data, theme management and mobile navigation functionality.



\*\*src/style.css\*\*: Contains the Tailwind CSS import, custom design tokens, animations and additional styles used for the application's visual appearance.



\*\*vite.config.js\*\*: Configures Vite to use Tailwind CSS through the `@tailwindcss/vite` plugin.



\*\*package.json\*\*: Contains the project dependencies and Vite commands.



\## Autopsy



\### Tailwind CSS v4 and Design System



The application uses the CSS-first approach introduced in Tailwind CSS v4. Instead of using a `tailwind.config.js` file, Tailwind is imported directly into `style.css` using `@import "tailwindcss"`.



The `@theme` directive defines custom design tokens that can be used throughout the application as Tailwind utility classes.



The main colors used in the design system are:



| Token | Color | Purpose |

|---|---|---|

| `pikachu` | #FACC15 | Primary brand accent |

| `pokeball` | #EF4444 | Secondary brand accent |

| `midnight` | #101827 | Dark backgrounds |

| `cloud` | #F8FAFC | Light backgrounds |

| `ar` | #38BDF8 | Technological and holographic elements |



Additional tokens such as `surface`, `surface-raised`, `ink`, `muted` and `line` define the colors used by different interface elements. This allows the application to maintain a consistent appearance across its different sections and themes.



The design system also defines a shared font family and custom animation utilities.



\### Responsive Design



The application follows a mobile-first approach. The default Tailwind utility classes define the appearance on smaller screens, while responsive prefixes such as `sm:`, `md:` and `lg:` modify the layout as the screen becomes larger.



| Screen width | Layout |

|---|---|

| 360px | Single-column layout with collapsible navigation |

| 768px | Two-column layouts and expanded navigation |

| 1280px | Wider layouts with three-column feature and encounter sections |



Typography and spacing also adapt to different screen sizes. The `clamp()` function is used for certain headings, allowing their font size to scale between a minimum and maximum value depending on the viewport.



Maximum width utilities such as `max-w-7xl` prevent the content from becoming excessively wide on larger screens



\## Use of AI



I used Codex client in VS code for project development. I gave prompts to the AI assistant and tested the code myself, while the code was done by codex with ChatGPT to explain and summarize any changes made. All testing and verification was done myself, as well as design decisions. 



Example prompts:

\- "Initialize a Vite project using Tailwind CSS v4 and establish a custom design system using the @theme directive."

\- "Create a promotional landing page for PokéLens AR, combining a premium technology advertisement with Pokémon-inspired branding."

\- "Refine the responsive layout using a mobile-first approach, Flexbox, Grid and Tailwind breakpoint utilities."

\- "Implement dark mode using Tailwind's dark variant, respecting system preferences and saving the selected theme using localStorage."

\- "Implement a custom entrance animation using @keyframes and @theme, refine the visual design and validate the application."

\- "Improve accessibility and navigation through a skip-to-content link, smooth scrolling and appropriate scroll margins."

(All prompts included additional requirements, which have been omitted here for clarity.)

