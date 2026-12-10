# KitchenScript — Architecture

## Overview

KitchenScript is a React frontend application for discovering, searching, and viewing recipes, with demo sign-up, login, favorites, and profile features.

The application is organized by layer: pages, components, hooks, and API modules live in separate folders. Components, pages, and hooks use domain subfolders where applicable; API modules are currently flat files in `src/api/`.

There is no KitchenScript backend or database. Recipe and category data is fetched from TheMealDB, profile data from JSONPlaceholder, and demo account and user recipe-ID state are stored in the browser. These external services and browser storage are not a KitchenScript backend.

## High-level architecture

```text
User
 │
 ▼
React Page
 │
 ▼
Domain hook
 │
 ▼
Domain API module
 │
 ├── external recipe APIs
 ├── JSONPlaceholder   # Demo profile data
 └── localStorage     # Demo accounts and recipe IDs
```

Pages generally use hooks, which call API modules. Some components also read or write `localStorage` directly; this is existing behavior, not a strict architectural boundary.

## Project structure

```text
kitchenscript/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── img_heroSection_bg.jpg
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx
│   │   └── providers.jsx
│   │
│   ├── api/                 # Flat API modules and error helpers
│   ├── assets/              # Images and domain CSS modules
│   ├── components/          # Domain UI components
│   ├── context/             # Empty placeholder
│   ├── hooks/               # Domain hooks
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   ├── AppLayout.jsx
│   │   └── AdminLayout.jsx
│   ├── mocks/               # Demo users, favorites, and principles
│   ├── pages/               # Route screens and error pages
│   ├── shared/              # Shared layouts, hooks, and UI
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── tests/
│   ├── setup.js
│   └── unit/                # app, discovery, profile, recipes, search
│
├── .github/
│   └── workflows/
│       └── ci.yml
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── docs/ARCHITECTURE.md
└── vite.config.js
```

The tree is abbreviated: domain folders contain the current implementation, and placeholder folders may contain only `.gitkeep`.

## Tests

Unit and component tests use Vitest, jsdom, and React Testing Library. Place them in `tests/unit/`,
organized by domain or application area. The shared `tests/setup.js` file loads the Testing Library matchers
and is configured in `vite.config.js`.

There is currently no `tests/e2e/` directory or end-to-end test runner.

The GitHub Actions workflow at `.github/workflows/ci.yml` runs lint, tests, and a production build on pushes and pull requests targeting `main`. CI uses Node.js 22.

## Application layer

The `src/app/` folder contains the global application assembly.

| Element           | Responsibility                                  |
| ----------------- | ----------------------------------------------- |
| `main.jsx`      | Vite entry point and React mounting             |
| `App.jsx`       | Composes providers and the router               |
| `router.jsx`    | Declares application routes                     |
| `providers.jsx` | Provider composition (currently empty)       |
| `src/layouts/`  | Public, authenticated, and admin layouts        |

### Routes

| Route         | Page                 | Current behavior                                                |
| ------------- | -------------------- | --------------------------------------------------------------- |
| `/`           | `HomePage`           | Discovery page                                                  |
| `/signup`     | `SignupPage`         | Demo registration; account stored in `localStorage`             |
| `/login`      | `LoginPage`          | Demo login using local mock/browser-stored accounts              |
| `/recipes`    | `RecipesPage`        | Recipe search/list                                              |
| `/recipes/:recipeId` | `RecipeDetailPage` | Recipe detail fetched from TheMealDB                    |
| `/search`     | `SearchPage`         | Recipe search                                                   |
| `/categories` | `CategoriesPage`     | Categories                                                      |
| `/favorites`  | `FavoritesPage`      | Favorite IDs stored in `localStorage`; recipe details fetched externally |
| `/profile`    | `ProfilePage`        | Uses `:id` route parameter for demo profile lookup              |
| `/admin`      | `AdminPage`          | Placeholder; checks whether a current user exists               |
| `*`           | `NotFoundPage`       | Not-found page                                                  |

Routes are declared in `src/app/router.jsx`. No route-level `AuthGuard` or `AdminRoute` is configured. `CookingPage` exists but is not registered as a route.

## Domain areas

Domain folders are used in `components/`, `pages/`, and `hooks/`. API modules are currently flat in `src/api/`; some domain folders in other layers are placeholders.

| Domain         | Responsibility                                         |
| -------------- | ------------------------------------------------------ |
| `auth`       | Demo registration, login, logout, and current user         |
| `discovery`  | Home page, recipe cards, category filters, contact form    |
| `recipes`    | Recipe list and detail                                      |
| `search`     | Search and category filters                                 |
| `cooking`    | Cooking page placeholder; not routed                        |
| `favorites`  | Favorite and cooked recipe IDs and their display            |
| `categories` | Category page                                                |
| `profile`    | Demo user profile and favorite/cooked recipes              |
| `admin`      | Admin page placeholder                                      |

Recipe creation/editing, moderation, category administration, and dietary preference management are not implemented.

### Domain folders

For new code, create a domain subfolder only in the layers it needs. The API layer has not yet been reorganized this way:

```text
src/
├── pages/<domain>/      # Screens associated with routes
├── components/<domain>/ # Domain-specific UI components
├── hooks/<domain>/      # State, loading, and action logic
└── api/                 # Current API modules are flat files
```

## Shared layer

The `src/shared/` folder contains only truly reusable code.

| Folder      | Content                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| `ui/`     | Shared `ErrorAlert` component and styles; directory otherwise mostly placeholder |
| `api/`    | Placeholder; the current API modules are in `src/api/` |
| `hooks/`  | `useFetch` and `useLocalStorage` |
| `styles/` | Placeholder; global styles currently live in `src/index.css` and `src/App.css` |

`shared/` must not depend on domain-specific code or the application layer.

## Mock data

`src/mocks/` contains demo/local data, but it is not the source for recipe and category API calls.

| File               | Mocked data                                    |
| ------------------ | ---------------------------------------------- |
| `users.js`       | Demo account used by authentication             |
| `principles.js`  | Content displayed in the discovery page         |
| `favorites.js`   | Legacy demo favorite/cooked IDs                  |

There are no `recipes.js`, `ingredients.js`, or `categories.js` mock files in `src/mocks/`. Favorites and cooked IDs are stored in `localStorage`; the mock IDs are filtered as legacy entries.

Current data sources include TheMealDB for recipes and categories, JSONPlaceholder for profile lookup, and `localStorage` plus `src/mocks/users.js` for demo authentication. `src/api/` also contains empty `adminApi.js`, `categoriesApi.js`, and `cookinApi.js` placeholders. A future KitchenScript backend would require replacing these demo/external sources and establishing stable application-owned data contracts.

### Data contracts

The current API modules normalize external responses into frontend-specific objects; there is no shared, backend-owned domain model yet.

| Data             | Current shape / source                                                                  |
| ---------------- | --------------------------------------------------------------------------------------- |
| Recipe card      | `id`, `title` or `name`, `image`, `category`, and summary/instructions; TheMealDB       |
| Recipe detail    | Recipe card fields plus `area`, `instructions`, and ingredient name/quantity pairs      |
| Category         | Category names or `{ id, name }`, depending on the API module; TheMealDB                |
| Profile          | JSONPlaceholder user object                                                            |
| Demo user        | `id`, `fullName`, `email`, `favoriteCuisine`, `password`; local mock/browser storage     |
| Favorites/cooked | Arrays of recipe IDs in `localStorage`                                                  |

These shapes differ between API modules and should not be treated as a stable public contract.

### Error handling

`src/api/errorsApi.js` provides error creation/status constants. API modules wrapping `fetch` convert network failures and non-OK responses to these errors; a shared HTTP client is not currently implemented.

| Status / case        | Current handling                                              |
| -------------------- | ------------------------------------------------------------- |
| `400`                | Used for demo signup validation errors                        |
| `401`                | Used for demo login errors; no general redirect policy        |
| `403`                | Admin page shows a forbidden page when no user is stored      |
| `404`                | Recipe/profile pages may show a not-found page                |
| Network / `5xx`      | API wrappers create server errors; pages may show error UI     |
| `422`                | No general field-validation integration is implemented        |

### Rules

- Pages and hooks handle loading and errors where implemented; state property names vary by hook.
- API wrappers use `createApiError` to normalize some failures.
- Field-level errors from an application backend are not currently supported.
- Error and empty-state handling is not yet uniform across the application.

## Data flow

### View a recipe

```text
RecipeDetailPage
  → useRecipe(recipeId)
    → src/api/recipesApi.js
      → TheMealDB
```

The page displays loading, error, not-found, or recipe content based on the external API response. There is no publication/moderation status.

### Demo login

```text
LoginPage
  → src/api/authApi.js
    → src/mocks/users.js / localStorage
```

Authentication is demo-only: account records, including passwords, are stored in browser `localStorage`. Do not use this mechanism for production authentication.

### Future backend error handling

When a KitchenScript backend is introduced, the frontend will need a consistent policy for cases such as:
- `401 Unauthorized`: redirect the user to `/login`.
- `403 Forbidden`: display an access-denied message.
- `422 Unprocessable Content`: display field-level validation errors.
- `404 Not Found`: display a “not found” state.
- `500 Internal Server Error`: display a generic error message and allow retry.

## Domain rules

The following are proposed future application/backend rules, not guarantees of the current frontend:

- A user’s email address and username are unique. Passwords are stored as hashes on the backend; the frontend must not be responsible for password hashing or enforcing uniqueness.
- A recipe belongs to its author and contains one or more ingredient lines and steps.
- An ingredient line belongs to a recipe and references an ingredient.
- Ingredient quantities must be positive.
- An ingredient line’s position is unique within a recipe.
- Recipe steps are ordered starting from 1.
- A category slug is unique.
- The user-recipe pair is unique in favorites; the favorite records its date of addition.
- A recipe submitted by a member starts in `PENDING_MODERATION`. An administrator may publish or refuse it; a published recipe may be hidden. The recipe statuses are `PENDING_MODERATION`, `PUBLISHED` and `REJECTED`.
- A user can be active or suspended.

## Dependency rules

| Layer                    | Can import                                    | Must not import                                    |
| ------------------------ | --------------------------------------------- | -------------------------------------------------- |
| `shared/`              | Its own files and npm dependencies            | Domain folders, `app/`                           |
| `api/`                 | External services, `shared/`, and data adapters | Pages and UI components                          |
| `hooks/<domain>/`      | API modules and `shared/`                     | Pages and components                               |
| `components/<domain>/` | Domain components and `shared/ui/`             | API modules (preferred convention)                 |
| `pages/<domain>/`      | Domain components/hooks and `shared/`          | API modules and data sources directly (preferred)  |
| `app/`                 | Pages, layouts, and shared application code     | Data access directly (preferred convention)        |

### Rules

- Prefer keeping pages focused on composing components and hooks.
- Prefer calling API modules from hooks rather than UI components.
- API modules own external requests and data normalization.
- These are target conventions; some current components access `localStorage` directly.
- Keep imports within a domain where practical; move genuinely reusable behavior to `shared/`.
- Generic components belong in `shared/ui/`.
- Domain components remain in `components/<domain>/`.
