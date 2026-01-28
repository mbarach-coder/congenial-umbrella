# Copilot Instructions for codespaces-react

> Short: Small Vite + React starter used in Codespaces. Focus on quick UI edits, small component additions, and testing with Vitest.

## Big picture
- Small single-page React app bootstrapped with **Vite**. Entrypoint: `src/index.jsx` → `src/App.jsx`.
- No backend; static assets live under `public/` and `src/` (e.g., `public/manifest.json`, `public/Octocat.png`).
- Build is a standard Vite build (`npm run build`) producing a production bundle in `dist` (or `build` depending on config).

## Primary workflows / commands (examples)
- Start dev server (Codespaces/Local): `npm start` (runs `vite --port 3000`). Note: `BROWSER=none` is set so the host browser won't auto-open in Codespaces.
- Run tests: `npm test` (uses **Vitest**). Tests are written with `vitest` + `@testing-library/react` in `src/*.test.jsx` (e.g., `src/App.test.jsx`).
- Build for production: `npm run build` (runs `vite build`).
- Preview production build locally: `npm run preview`.

## Project-specific conventions & patterns
- File extensions: **.jsx** for React components (no TypeScript in this repo).
- Tests: use `vitest` and the testing library; assertions use `expect` imported from `vitest`. See `src/App.test.jsx` as canonical example.
- Styling: simple CSS files next to components (e.g., `src/App.css`, `src/index.css`). Follow existing class names like `.App`, `.App-header`.
- Static images/assets: import or reference from `public/` when used in markup (e.g., `<img src="Octocat.png" />`).

## What to change and how to test it (practical examples)
- Add a new component `src/components/MyWidget.jsx`:
  - Create `MyWidget.jsx` and `MyWidget.css` alongside tests in `src/components/MyWidget.test.jsx`.
  - Import and render it in `src/App.jsx` to verify UI and styling.
  - Run `npm start` to check live reload; run `npm test` to ensure tests pass.

- Modify app to include new static asset:
  - Place image in `public/` and reference it as `/your-image.png` or directly `your-image.png` from components.

## Integration / external points
- No remote services or APIs configured in this repo. Any addition of network calls should include: mocked fetch in tests (jsdom + vitest) and a simple API wrapper module under `src/lib/`.

## Testing notes / quirks
- Tests run using **Vitest** and `jsdom` environment (configured via `vitest` devDependency). Keep tests isolated and avoid depending on external services.
- Use `@testing-library/react` utilities (`render`, `screen`) as in `src/App.test.jsx`.

## Debugging tips
- Dev server logs show Vite compilation errors; fix syntax or import issues and server auto-reloads.
- For unit tests: run `npm test -- -u` to update snapshots (if snapshot testing is added later).

## When to open a PR vs. direct changes
- This repo is a starter; treat it like a regular repo:
  - Add a feature → create branch → open PR with description of changes and how to test locally.
  - Include tests for any behavior added or changed.

## Files to inspect for project conventions
- `package.json` — scripts and devDependencies (`vite`, `vitest`, `@vitejs/plugin-react`).
- `src/App.jsx`, `src/index.jsx` — app entry and example component structure.
- `src/App.test.jsx` — canonical test pattern for this repo.

## Examples of language to use in commit messages/PRs
- "feat(ui): add MyWidget component with tests"
- "fix(build): adjust asset path to public/ to fix image loading in production"

---

If anything above is unclear or you want me to expand specific sections (e.g., adding a sample component + test PR template, or rules for branching/semantics), tell me which parts to expand and I'll iterate.