# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a TypeScript/React web application. The codebase is in early setup — infrastructure conventions are defined but the application scaffold has not been built yet.

## Commands

The project uses Node.js tooling. Once `package.json` is configured, the expected commands are:

```bash
npm install          # Install dependencies
npm run build        # Build the application
npm run lint         # Run ESLint
npm test             # Run all tests
npm test -- ComponentName.test.tsx  # Run a single test file
```

## Architecture

### Project Structure

Feature-first organization — group files by domain, not by type:

```
src/
  features/
    [feature-name]/
      components/   # UI components for this feature
      hooks/        # Custom hooks
      store/        # RTK slice + selectors
      api/          # RTK Query endpoints
      types.ts
  shared/
    components/     # Reusable, domain-agnostic components
    hooks/
    utils/
    types.ts
  app/
    store.ts        # Redux store setup
    App.tsx
    main.tsx
```

No barrel files (`index.ts` that re-export everything) — they hide dependencies and slow down tooling. Co-locate tests next to source files (`Component.test.tsx` beside `Component.tsx`).

### State Management

- **Redux Toolkit (RTK)** for all global and shared state — one slice per domain concept via `createSlice`
- **RTK Query** for all data fetching and server state — do not use `useEffect` + `fetch`/`axios` directly
- Local UI-only state (toggles, input focus) uses `useState`
- Selectors in the slice file or a dedicated `selectors.ts`; memoize derived data with `createSelector`
- Thunks are a last resort — prefer RTK Query mutations and queries

### TypeScript Conventions

- Strict mode enabled; avoid `any` — prefer `unknown` with explicit narrowing
- `interface` for object shapes, `type` for unions/intersections/utility types
- Types co-located with their feature in `types.ts` files
- Use `as const` objects with a derived union type instead of enums:
  ```ts
  const Direction = { Up: "up", Down: "down" } as const;
  type Direction = (typeof Direction)[keyof typeof Direction];
  ```
- Never use non-null assertion (`!`) without a comment explaining why it is safe
- Absolute imports only (configured via `tsconfig` paths) — no deep relative paths

### React Conventions

- Functional components only — no class components
- One component per file, filename matches component name (PascalCase)
- Props typed with an `interface` named `<ComponentName>Props`, destructured in the function signature
- Extract logic into custom hooks when a component has more than one piece of non-trivial state/effect logic
- Separate presentational components (pure UI) from container components (connected to state/data)
- Avoid prop drilling more than 2 levels — use context or state management
- Never use array index as a `key` for dynamic lists
- Split files beyond ~150–200 lines

### Testing

Uses Jest + React Testing Library. Test behavior, not implementation.

- Query priority: `getByRole` → `getByLabelText` → `getByText` → `getByTestId`
- Mock at the boundary (API calls, external modules) — never mock internal functions
- Every RTK Query endpoint used in a component needs at least one integration test
- Follow Arrange / Act / Assert with a blank line between sections

## What to Avoid

- `useEffect` for data fetching or derived state (use RTK Query)
- `any`, `// @ts-ignore`, unexplained `as unknown as X` casts
- Deeply nested ternaries in JSX — extract to a variable or sub-component
- Default exports for anything other than page-level route components
- Committing `console.log` statements
- Copying logic across features instead of extracting a shared hook or utility
