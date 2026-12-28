# Sample Login Frontend App

[← Back to Project README](../README.md)

A minimalistic welcome and modal login web application built with **Angular 22**, **Angular Material (M3 `azure-blue` theme)**, **Tailwind CSS v4**, and **Font Awesome 7**.

## Features & Behavior

- **Welcome Screen**: Centered card displaying a single prominent **Log in** button.
- **Lazy-Loaded Login Modal**: Clicking **Log in** dynamically loads and opens an Angular Material dialog (`MatDialog`) containing:
  - **Username** input
  - **Password** input with an accessible Show/Hide visibility toggle (`aria-pressed` / `aria-label`)
  - **Cancel** and close (`×`) controls
  - **Log in** submit button (remains enabled so invalid attempts always produce feedback)
- **Validation Rules**:
  - Username must start with `test` (case-insensitive).
  - Password must contain **only numeric characters (`0–9`)** with a **minimum length of 8**.
  - Letters and special characters are not allowed in the password.
- **Error Handling**: On failed login, the modal stays open with the form intact so users do not need to reopen it, and displays a generic error banner (`Login failed. Invalid username or password.`) without revealing rule details.
- **Success & Logout Flow**: On successful login, the modal closes and the page displays `Login successful!`, a personalized welcome message (`Welcome back, <username>.`), and a **Log out** button that resets the app back to the welcome screen.
- **Security & Accessibility**:
  - No credentials are stored in repository files or `.env` files.
  - No credentials are logged to the console or persisted to browser storage.
  - Semantic `<form>`, `autocomplete`, `inputmode="numeric"`, `autocorrect`/`autocapitalize`/`spellcheck` attributes, and password pasting allowed.
  - Live-region announcements via `role="alert"` (error) and `role="status"` / `aria-live="polite"` (success), keyboard navigation, and `:focus-visible` focus rings.

## Tech Stack

- **Framework**: Angular `^22.3.0` (standalone components, signals, reactive forms)
- **UI Components**: Angular Material & CDK `^22.3.5` (prebuilt `azure-blue` M3 theme)
- **Styling**: Tailwind CSS `^4.1.12` via `@tailwindcss/postcss`
- **Icons**: Font Awesome Free `^7.3.1` (`fontawesome.min.css` and `solid.min.css`)
- **Language**: TypeScript `~6.0.2`

## Project Structure

- [`src/app/app.ts`](src/app/app.ts) — Root component rendering the welcome and authenticated views and lazy-loading `LoginDialog`.
- [`src/app/app.config.ts`](src/app/app.config.ts) — Root application providers (unused router provider omitted to keep the initial bundle lean).
- [`src/app/auth/auth.model.ts`](src/app/auth/auth.model.ts) — Immutable `LoginCredentials` and `LoginResult` interfaces.
- [`src/app/auth/auth.service.ts`](src/app/auth/auth.service.ts) — Single-source credential validation rules and signal-based authentication state (`login`, `logout`, `isAuthenticated`, `authenticatedUsername`).
- [`src/app/auth/login-dialog.ts`](src/app/auth/login-dialog.ts) — Material modal login form with generic error alert and password visibility toggle.
- [`src/styles.css`](src/styles.css) & [`src/index.html`](src/index.html) — Tailwind CSS v4 import, Material notched-outline compatibility fix, `:focus-visible` styling, and document shell.
- [`angular.json`](angular.json) — Build configuration, budgets, and bundled Material/Font Awesome stylesheets.

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser. Changes reload automatically.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start the local development server (`ng serve`) at `http://localhost:4200/`. |
| `npm run build` | Compile an optimized production build into `dist/frontend/`. |
| `npm run watch` | Run a continuous development build (`ng build --watch --configuration development`). |

Automated unit and end-to-end test files are intentionally omitted (`skipTests: true` in [`angular.json`](angular.json)).
