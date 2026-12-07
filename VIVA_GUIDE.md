# Viva Preparation & Syllabus Alignment Guide
## Front End Engineering-II (25CSE0203) — Complete Syllabus (Topics 1–90)

This master reference guide maps Front End Engineering-II course requirements (**Topics 1–90**) to verified files, hooks, components, tests, and configurations inside **Celestial Odyssey — Space Explorer**.

> **Note on Feature Provenance:** Parts 1–3 document the **existing project baseline (Topics 1–72)** as verified in this repository. **Part 4 (Topics 73–84)** and **Part 5 (Topics 85–90)** document the **newly implemented** testing, optimization, dashboard mini-project, production configuration, and capstone features.

---

## Part 1: Core Topics (1–42) *(Existing Project Baseline)*

### 1. HTML5 Semantic Tags
- **Locations**:
  - `<header>` & `<nav>` in `src/components/Navbar.jsx`
  - `<main>` in `src/App.jsx`
  - `<section>` & `<article>` in `src/pages/Home.jsx`, `src/components/Hero.jsx`, `src/components/PlanetCard.jsx`, `src/components/ConstellationCard.jsx`, `src/components/FeatureCard.jsx`
  - `<footer>` in `src/components/Footer.jsx`
- **Viva Explanation**: "Semantic tags convey structural and contextual meaning to browsers, search engines, and assistive technologies (screen readers) rather than using generic `<div>` containers."

### 2. CSS Box Model
- **Locations**: `src/styles/index.css`
- **Implementation**: Universal box-sizing reset (`*, *::before, *::after { box-sizing: border-box; }`), custom padding, centered `.container` layout, and design token variables (`--radius-lg: 20px`).

### 3. CSS Flexbox
- **Locations**: `src/styles/index.css`, `src/components/Navbar.jsx`
- **Implementation**: Responsive 1D layouts using `display: flex`, `justify-content: space-between`, `align-items: center`, and `gap`.

### 4. CSS Grid
- **Locations**: `src/styles/index.css`, `src/pages/Planets.jsx`, `src/pages/Dashboard.jsx`
- **Implementation**: 2D responsive grid layouts using `.grid-cols-4`, `.grid-cols-3`, and `.grid-cols-2`.

### 5. CSS Media Queries (Mobile-First Responsive Design)
- **Locations**: `src/styles/index.css`
- **Implementation**: Responsive breakpoints at `@media (max-width: 1023px)` (tablet grid adjustment & collapsible navigation drawer) and `@media (max-width: 767px)` (single-column grids and stacked footer).

### 6. JavaScript ES6+ Features
- **Locations**: Across all files in `src/`.
- **Implementation**: Arrow functions, template literals, destructuring (`const { favoritesCount } = useFavorites()`), spread/rest syntax (`[...prev, newItem]`), optional chaining (`telemetry?.isLive`), and ES modules (`import` / `export`).

### 7. Fetch API
- **Locations**: `src/services/spaceApi.js`
- **Implementation**: Native browser `fetch()` retrieving live ISS telemetry coordinates and NASA Astronomy Picture of the Day (APOD), with offline fallback simulation if external APIs are unreachable.

### 8. Async / Await & Promises
- **Locations**: `src/services/spaceApi.js`, `src/hooks/useFetch.js`, `src/pages/ISS.jsx`, `src/pages/APOD.jsx`
- **Implementation**: `async` / `await` functions handling Promise resolution, `response.ok` validation, and `try...catch...finally` error propagation.

### 9. JSON (JavaScript Object Notation)
- **Locations**: `src/data/planetsData.json`, `src/data/constellationsData.json`, `src/data/quizData.json`
- **Implementation**: Structured JSON datasets for planetary physics, star catalog constellations, and space trivia questions.

### 10. Browser Local Storage
- **Locations**: `src/hooks/useLocalStorage.js`
- **Implementation**: Persistent key-value serialization (`window.localStorage.getItem` and `setItem` with `JSON.parse` / `JSON.stringify`) storing theme, favorites, mission logs, and quiz personal bests.

### 11. React Components
- **Locations**: `src/components/`, `src/components/forms/`, `src/components/dashboard/`, `src/pages/`
- **Implementation**: Modular, single-responsibility functional components.

### 12. React Props
- **Locations**: `src/components/PlanetCard.jsx`, `src/components/Pagination.jsx`, `src/components/StatCard.jsx`
- **Implementation**: Unidirectional data flow passing data and callback handlers (`planet={planet}`, `onPageChange={setCurrentPage}`).

### 13. React State (`useState`)
- **Locations**: `src/pages/Quiz.jsx`, `src/pages/Planets.jsx`, `src/pages/MissionLog.jsx`
- **Implementation**: Component-level state tracking active quiz question index, score counters, modal visibility, search queries, and filter parameters.

### 14. `useEffect` Hook & Lifecycle Management
- **Locations**: `src/pages/ISS.jsx`, `src/hooks/useFetch.js`, `src/components/Modal.jsx`, `src/context/ThemeContext.jsx`
- **Implementation**: Synchronizing side effects on mount/update (polling timers, keyboard listeners, DOM `data-theme` attribute, network fetches) with mandatory cleanup functions (`clearInterval`, `removeEventListener`, `abort()`).

### 15. `useRef` Hook
- **Locations**: `src/components/SearchBar.jsx`, `src/components/OrbitRadar.jsx`, `src/hooks/useFetch.js`, `src/pages/APOD.jsx`
- **Implementation**: Direct DOM references for `<input>` focus and HTML5 `<canvas>` rendering, plus mutable instance refs (`abortControllerRef`, `requestIdRef`) that persist across renders without triggering re-renders.

### 16. `useMemo` Hook
- **Locations**: `src/pages/Planets.jsx`, `src/pages/Constellations.jsx`, `src/pages/MissionLog.jsx`, `src/pages/Dashboard.jsx`
- **Implementation**: Memoizing filtered, sorted, and paginated celestial datasets and dashboard aggregates.

### 17. `useCallback` Hook
- **Locations**: `src/hooks/useFetch.js`, `src/context/FavoritesContext.jsx`, `src/context/ToastContext.jsx`, `src/context/ThemeContext.jsx`
- **Implementation**: Memoizing callback references across renders to maintain stable dependencies in `useEffect` and prevent unnecessary child re-renders.

---

## Part 2: Advanced Topics (43–72) *(Existing Project Baseline)*

### 18. React Context API & Provider Pattern (Topics 43–47)
- **Locations**:
  - `src/context/FavoritesContext.jsx`
  - `src/context/ThemeContext.jsx`
  - `src/context/ToastContext.jsx`
  - Root wrapping in `src/App.jsx`
- **Viva Explanation**:
  > "Context API eliminates prop drilling by providing shared state at the top level and consuming it anywhere in the tree via `useContext`. `FavoritesContext` synchronizes bookmarked planets, constellations, and APOD images in real time with the `Navbar` badge."

### 19. Controlled Forms & Reusable Form Field Components (Topics 48–52)
- **Locations**:
  - `src/components/forms/InputField.jsx`
  - `src/components/forms/SelectField.jsx`
  - `src/components/forms/TextAreaField.jsx`
  - `src/components/forms/LogForm.jsx`
- **Implementation**: Controlled inputs binding `value` and `onChange` to React state, live character counter (`maxLength={600}`), dynamic `<option>` mapping, and form reset on submission.

### 20. Client-Side Form Validation & Error State Tracking (Topics 53–56)
- **Locations**:
  - `src/components/forms/LogForm.jsx`
  - `src/components/forms/InputField.jsx`
- **Implementation**:
  - Pure validation function checking minimum title length (`>= 3`), celestial target (`>= 2`), non-future observation date, category selection, and minimum notes length (`>= 10`).
  - Touched state tracking (`touched[field]`) with accessible `role="alert"`, `aria-invalid`, and `aria-describedby` error messages.

### 21. Full CRUD Operations with Immutable State Updates (Topics 57–60)
- **Locations**: `src/pages/MissionLog.jsx`
- **Implementation**:
  - **Create**: Spread operator `[logData, ...(prev || [])]`
  - **Read**: Search, category filtering, and date/title sorting
  - **Update**: `prev.map((item) => (item.id === editingLog.id ? logData : item))`
  - **Delete**: `prev.filter((item) => item.id !== deleteTarget.id)` with confirmation `Modal`

### 22. Dynamic Routing & Fallback Navigation (Topics 61–64)
- **Locations**:
  - Route definitions in `src/App.jsx`
  - Dynamic params (`useParams`, `useNavigate`) in `src/pages/PlanetDetail.jsx`
  - 404 wildcard fallback (`path="*"`) in `src/pages/NotFound.jsx`
- **Viva Explanation**:
  > "React Router v7 (`BrowserRouter`, `Routes`, `Route`) maps client-side URLs like `/planet/:id` dynamically using `useParams()`, handles programmatic navigation with `useNavigate()`, and catches unmatched paths with `<Route path='*' element={<NotFound />} />`."

### 23. Performance Optimization: Debounced Search (Topics 65–66)
- **Locations**:
  - Custom hook: `src/hooks/useDebounce.js`
  - Consumed in `src/pages/Planets.jsx`, `src/pages/Constellations.jsx`, and `src/pages/MissionLog.jsx`
- **Viva Explanation**:
  > "Debouncing delays expensive array filtering until typing pauses (300ms). Keystrokes update the controlled input immediately while `clearTimeout` in `useEffect` cleanup cancels intermediate timers."

### 24. Network Request Cancellation & `AbortController` (Topics 67–68)
- **Locations**:
  - `src/hooks/useFetch.js`
  - `src/services/spaceApi.js`
  - `src/pages/APOD.jsx`
- **Viva Explanation**:
  > "When users change APOD dates rapidly or unmount a component mid-request, `abortController.abort()` cancels the stale in-flight `fetch()` via its `AbortSignal`, preventing race conditions and stale state overwrites."

### 25. API Retry Mechanism & Telemetry Fallback (Topic 69)
- **Locations**:
  - `src/hooks/useFetch.js`
  - `src/components/ErrorMessage.jsx`
  - `src/pages/APOD.jsx`
  - `src/pages/ISS.jsx`
- **Implementation**: Bounded retry counter (`retryCount < maxRetries`), manual Retry buttons on failure states, and clear UI badges distinguishing live telemetry from offline simulated orbital calculations.

### 26. UI Toast Notification System (Topic 70)
- **Locations**:
  - Context: `src/context/ToastContext.jsx`
  - Container: `src/components/ToastContainer.jsx`
  - Single Toast: `src/components/Toast.jsx`
- **Implementation**: Auto-dismissing stacked notification queue supporting `success`, `error`, `info`, and `warning` types with accessible `role="status"` and `aria-live="polite"`.

### 27. Numbered Pagination & Data Windowing (Topic 71)
- **Locations**:
  - Reusable component: `src/components/Pagination.jsx`
  - Integrated into `src/pages/Constellations.jsx` and `src/pages/MissionLog.jsx`
- **Implementation**: Calculates `totalPages = Math.ceil(total / itemsPerPage)`, slices arrays `items.slice(start, start + itemsPerPage)`, disables boundary buttons, and resets to page 1 when filters change.

### 28. Centralized Multi-Context State Architecture (Topic 72)
- **Locations**:
  - `src/context/ThemeContext.jsx`, `src/context/ToastContext.jsx`, `src/context/FavoritesContext.jsx`, `src/hooks/useLocalStorage.js`
- **Viva Explanation**:
  > "Instead of a monolithic global store, Celestial Odyssey separates cross-cutting concerns into dedicated Context providers (`ThemeProvider`, `ToastProvider`, `FavoritesProvider`) combined with custom hooks (`useTheme`, `useToast`, `useFavorites`, `useLocalStorage`) and memoized context values."

---

## Part 3: Baseline Viva Questions & Model Answers

1. **Q: How is global state organized in Celestial Odyssey?**
   - **Answer:** "We separate global concerns into three focused Context providers in `src/context/`: `ThemeContext` (theme mode synced to `data-theme`), `ToastContext` (notification queue), and `FavoritesContext` (saved planets, constellations, and APOD items persisted in `localStorage`)."
2. **Q: What is the benefit of `useDebounce`?**
   - **Answer:** "Without debouncing, every keystroke triggers array filtering across card grids. `useDebounce` postpones filtering by 300ms after the user stops typing, keeping typing responsive while reducing unnecessary computation."
3. **Q: Why is `AbortController` important when fetching APIs in React?**
   - **Answer:** "If a user rapidly steps through dates in `src/pages/APOD.jsx` or navigates away before a request finishes, `controller.abort()` cancels the earlier HTTP request so stale responses cannot overwrite newer state."
4. **Q: How does the application ensure baseline accessibility?**
   - **Answer:** "Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `:focus-visible` outlines, skip-to-content link, `htmlFor`/`id` form labels, `aria-invalid`/`aria-describedby` error links, `role="dialog"` on modals, and `role="status"` on loaders and toasts."

---

# Part 4: Testing, Performance Optimization and Production React (Topics 73–84) *(Newly Implemented)*

### 73. Testing Basics with Jest and React Testing Library
- **Simple Theoretical Explanation**:
  **Jest** is a JavaScript test runner providing assertions (`expect`), test suites (`describe`, `test`), mocking (`jest.spyOn`, `jest.fn`), fake timers, and a simulated browser DOM (`jest-environment-jsdom`). **React Testing Library (RTL)** mounts React components into JSDOM and encourages testing behavior the way real users and assistive technologies experience it—via accessible roles, labels, and visible text rather than internal implementation details.
- **Actual Implementation Location**:
  - `jest.config.cjs`
  - `babel.config.cjs`
  - `src/setupTests.js`
  - `src/test-utils/renderWithProviders.jsx`
  - `src/__mocks__/fileMock.js` & `src/__mocks__/envMock.js`
  - `package.json` (`test`, `test:watch`, `test:coverage`)
- **Relevant Code Snippet** (`jest.config.cjs`):
  ```js
  module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
    moduleNameMapper: {
      '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
      '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/src/__mocks__/fileMock.js',
      '^.*/config/env$': '<rootDir>/src/__mocks__/envMock.js',
    },
    transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  };
  ```
- **Why Used**: Catches regressions automatically across refactors and validates components in an automated CI-friendly workflow without manually clicking through every screen.
- **How It Works Internally**: `babel-jest` transpiles ES modules and JSX to CommonJS for Node; JSDOM creates a lightweight `window` and `document` environment; `setupTests.js` loads `@testing-library/jest-dom` matchers (`toBeInTheDocument`, `toHaveAttribute`), polyfills `TextEncoder`/`TextDecoder` for React Router v7, mocks HTML5 `<canvas>` `getContext`, and clears `localStorage` before each test.
- **Viva Questions & Answers**:
  1. **Q: Why do we use `identity-obj-proxy` and `fileMock.js` in Jest?**
     **A:** Node/Jest cannot execute `.css` or image imports directly, so `moduleNameMapper` maps style imports to `identity-obj-proxy` and asset imports to a string stub.
  2. **Q: Why prefer `getByRole` and `getByLabelText` over `getByTestId`?**
     **A:** Accessible queries verify that elements have proper ARIA roles, button names, and `<label>` associations, ensuring both functional correctness and screen-reader accessibility.

---

### 74. Unit Testing, Integration Testing, and UI Testing
- **Simple Theoretical Explanation**:
  - **Unit Testing** tests isolated functions, hooks, or single components (`useDebounce`, `useLocalStorage`, `Pagination`, `StatCard`).
  - **UI Testing** verifies visual states (loading spinners, error alerts, empty states, theme attributes).
  - **Integration Testing** verifies multiple components, Context providers, routing, and state working together (`MissionLog` CRUD modal + table + localStorage, `Favorites` + `FavoritesContext`, `AppRoutes` + `React.lazy` + `Suspense`).
- **Actual Implementation Location**:
  - **Unit tests**: `src/hooks/__tests__/useDebounce.test.js`, `src/hooks/__tests__/useLocalStorage.test.js`, `src/hooks/__tests__/useFetch.test.js`, `src/components/__tests__/Pagination.test.jsx`
  - **UI state tests**: `src/components/__tests__/StatusComponents.test.jsx`, `src/components/dashboard/__tests__/DashboardWidgets.test.jsx`
  - **Integration tests**: `src/__tests__/App.test.jsx`, `src/pages/__tests__/MissionLog.test.jsx`, `src/pages/__tests__/Favorites.test.jsx`, `src/pages/__tests__/Dashboard.test.jsx`
- **Relevant Code Snippet** (`src/__tests__/App.test.jsx`):
  ```jsx
  test('lazy loads Dashboard route via React.lazy and Suspense', async () => {
    renderAppAt('/dashboard');
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Space Exploration Dashboard' })).toBeInTheDocument()
    );
  });
  ```
- **Why Used**: Unit tests pinpoint exact bugs quickly, while integration tests prove that providers, routes, forms, and pages work cohesively together.
- **How It Works Internally**: `renderWithProviders` wraps tested components in `ThemeProvider`, `ToastProvider`, `FavoritesProvider`, and `MemoryRouter`, replicating the production provider tree inside JSDOM.
- **Viva Questions & Answers**:
  1. **Q: What is the difference between unit and integration testing in React?**
     **A:** Unit testing tests one hook or component in isolation (e.g., `SearchBar` or `useDebounce`), whereas integration testing renders multi-component flows (e.g., opening `Modal` -> filling `LogForm` -> updating `MissionLog` list and `localStorage`).
  2. **Q: How do you test custom hooks without a component?**
     **A:** Using `renderHook` and `act` from `@testing-library/react`, which mounts a tiny internal test component to execute the hook lifecycle.

---

### 75. Writing Tests for React Components, Props, State, Events, and User Interactions
- **Simple Theoretical Explanation**:
  Component tests pass props, simulate realistic user interactions (typing, clicking, selecting dropdown options) via `@testing-library/user-event`, mock async APIs with `jest.spyOn`, and assert resulting DOM updates with `waitFor`.
- **Actual Implementation Location**:
  - `src/components/__tests__/Navbar.test.jsx`
  - `src/components/__tests__/PlanetCard.test.jsx`
  - `src/components/__tests__/SearchBar.test.jsx`
  - `src/components/__tests__/ThemeToggle.test.jsx`
  - `src/components/__tests__/LogForm.test.jsx`
  - `src/pages/__tests__/ISS.test.jsx` & `src/pages/__tests__/APOD.test.jsx`
- **Relevant Code Snippet** (`src/components/__tests__/PlanetCard.test.jsx`):
  ```jsx
  test('toggles favorite state on heart button click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PlanetCard planet={samplePlanet} />);
    const favoriteBtn = screen.getByRole('button', { name: 'Favorite Mars' });
    expect(favoriteBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(favoriteBtn);
    expect(favoriteBtn).toHaveAttribute('aria-pressed', 'true');
  });
  ```
- **Why Used**: Ensures form validation, theme toggling, favorites state, mocked API loading/error retries, and pagination behave reliably under user input without calling live external APIs.
- **How It Works Internally**: `userEvent` dispatches full browser event sequences (`pointerDown`, `mouseDown`, `focus`, `click`, `keyDown`, `input`, `change`), triggering React's synthetic event handlers and state transitions accurately.
- **Viva Questions & Answers**:
  1. **Q: Why do we mock `spaceApi` in `ISS.test.jsx` and `APOD.test.jsx`?**
     **A:** Tests must be deterministic, fast, and offline-safe. Mocking `fetchISSPosition` / `fetchNASA_APOD` lets us test loading, live success, and failure/retry paths reliably.
  2. **Q: When should `waitFor` be used in RTL?**
     **A:** Whenever assertions depend on asynchronous updates such as resolved Promises, `useEffect` fetches, or `React.lazy` dynamic imports.

---

### 76. Performance Optimization Using Memoization
- **Simple Theoretical Explanation**:
  Memoization caches computed values (`useMemo`), function references (`useCallback`), or rendered component output (`React.memo`) across renders so React skips redundant work when dependencies or props have not changed.
- **Actual Implementation Location**:
  - `React.memo`: `src/components/PlanetCard.jsx`, `src/components/ConstellationCard.jsx`, `src/components/StatCard.jsx`, `src/components/FeatureCard.jsx`, and all 6 widgets in `src/components/dashboard/`
  - `useMemo`: `src/context/ThemeContext.jsx`, `src/context/FavoritesContext.jsx`, `src/context/ToastContext.jsx`, `src/pages/Dashboard.jsx`, `src/pages/Planets.jsx`, `src/pages/Constellations.jsx`, `src/pages/MissionLog.jsx`
  - `useCallback`: `src/context/ThemeContext.jsx`, `src/context/FavoritesContext.jsx`, `src/context/ToastContext.jsx`, `src/pages/Dashboard.jsx`, `src/pages/APOD.jsx`, `src/pages/ISS.jsx`, `src/hooks/useFetch.js`
- **Relevant Code Snippet** (`src/context/ThemeContext.jsx`):
  ```jsx
  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, toggleTheme, isDark: theme === 'dark' }),
    [theme, toggleTheme]
  );
  ```
- **Why Used**: Targeted memoization prevents `PlanetCard` grids from re-rendering while typing before the 300ms search debounce fires, prevents `ConstellationCard` grids from re-rendering when opening a modal, and keeps Context provider `value` objects stable.
- **How It Works Internally**: `React.memo` performs a shallow comparison of previous and next props (`Object.is`); `useMemo` and `useCallback` store `[value, deps]` in the fiber's hook linked list and only recompute when an item in `deps` changes by reference.
- **Viva Questions & Answers**:
  1. **Q: Why should you NOT wrap every single component in `React.memo`?**
     **A:** `React.memo` adds a prop-comparison cost on every render; if props change frequently (like new inline object/function props), shallow comparison always fails and wastes CPU.
  2. **Q: Why memoize Context `value` objects?**
     **A:** Without `useMemo`, `{ theme, toggleTheme }` creates a new object reference whenever the provider re-renders, forcing every `useContext` consumer to re-render even when state did not change.

---

### 77. Lazy Loading and React `Suspense`
- **Simple Theoretical Explanation**:
  `React.lazy()` dynamically imports a page module only when that route is first visited. `<Suspense fallback={...}>` renders a themed loading indicator while the split JavaScript chunk is being downloaded and parsed.
- **Actual Implementation Location**:
  - `src/App.jsx` (lazy-loaded pages + `<Suspense fallback={<Loader message="Loading cosmic module..." />}>`)
  - `src/components/Loader.jsx` (cosmic themed fallback UI)
- **Relevant Code Snippet** (`src/App.jsx`):
  ```jsx
  const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
  const Planets = lazy(() => import('./pages/Planets').then((m) => ({ default: m.Planets })));
  // ...
  <Suspense fallback={<Loader message="Loading cosmic module..." />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      {/* ... */}
    </Routes>
  </Suspense>
  ```
- **Why Used**: Keeps the initial landing page fast while downloading secondary pages (like `ISS`, `APOD`, `MissionLog`, `Dashboard`) on demand.
- **How It Works Internally**: `React.lazy` wraps a factory returning a `Promise` from dynamic `import()`. When React renders that component before the chunk resolves, it throws the Promise (suspending the subtree) to the nearest `<Suspense>` boundary, which renders `fallback` until the Promise resolves.
- **Viva Questions & Answers**:
  1. **Q: Why did we write `.then((m) => ({ default: m.Dashboard }))` in `App.jsx`?**
     **A:** `React.lazy` requires a module with a `default` export, while our pages use named exports (`export function Dashboard`). Mapping `{ default: m.Dashboard }` adapts named exports without breaking existing imports.
  2. **Q: Why keep `Home` eagerly imported instead of lazy-loading it?**
     **A:** `Home` is the entry route (`/`), so keeping it in the initial bundle avoids an extra network round-trip and loading flash on initial page load.

---

### 78. Code Splitting and Reducing Initial Application Loading Time
- **Simple Theoretical Explanation**:
  Code splitting breaks a large single JavaScript bundle into smaller chunks loaded on demand, combined with vendor chunking (`react-vendor`, `icons-vendor`) and native image `loading="lazy"` to reduce Time to Interactive (TTI).
- **Actual Implementation Location**:
  - `src/App.jsx` (11 route-level dynamic `import()` chunks)
  - `vite.config.js` (`build.rollupOptions.output.manualChunks`)
  - `src/components/PlanetCard.jsx` & `src/components/FeatureCard.jsx` (`loading="lazy"` on images)
- **Relevant Code Snippet** (`vite.config.js`):
  ```js
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'icons-vendor';
          }
        },
      },
    },
  }
  ```
- **Why Used**: Separates long-lived third-party libraries (`react-vendor`, `icons-vendor`) into cacheable chunks and splits route pages so initial visitors download only what they immediately need.
- **How It Works Internally**: Rollup (used by Vite during `vite build`) builds a dependency graph, emits separate hashed `.js` files in `dist/assets/` for each dynamic `import()` and `manualChunks` entry, and generates `<script type="module">` preloads in `dist/index.html`.
- **Viva Questions & Answers**:
  1. **Q: How can you verify code splitting actually worked?**
     **A:** Run `npm run build` and inspect the `dist/assets/` output—each lazy route (`Dashboard-*.js`, `Planets-*.js`, `ISS-*.js`, etc.) and `react-vendor-*.js` is emitted as a separate bundle chunk.

---

### 79. Understanding Component Re-Rendering and React Rendering Behavior
- **Simple Theoretical Explanation**:
  A React render is React calling component functions to compute the next Virtual DOM (React elements), diffing it against the previous tree (reconciliation), and committing only minimal DOM mutations. Re-renders occur when: (1) local `useState` changes, (2) a parent component re-renders, or (3) a subscribed Context value changes.
- **Actual Implementation Location**:
  - `src/pages/Planets.jsx` (typing `searchTerm` vs debounced `filteredPlanets`)
  - `src/context/ThemeContext.jsx`, `src/context/FavoritesContext.jsx`, `src/context/ToastContext.jsx`
- **Why Used**: Understanding render vs commit phases ensures we optimize actual bottlenecks rather than guessing.
- **How It Works Internally**: In React's Fiber architecture, the **Render Phase** runs component functions asynchronously/purely to build the work-in-progress Fiber tree; the **Commit Phase** applies real DOM updates synchronously and runs `useEffect` callbacks afterward.
- **Viva Questions & Answers**:
  1. **Q: Does a React re-render always update the browser DOM?**
     **A:** No. React diffs the new Virtual DOM against the previous one during reconciliation and only mutates actual DOM nodes that changed.

---

### 80. Understanding Unnecessary Re-Renders and Their Causes
- **Simple Theoretical Explanation**:
  Common causes of unnecessary re-renders include:
  1. Inline object/function literals passed to Context `Provider` `value={{ ... }}`.
  2. Unmemoized heavy list items re-rendering when unrelated sibling/modal state in the parent changes.
  3. Filtering/sorting arrays on every keystroke or render without `useMemo` and `useDebounce`.
- **Actual Implementation Location**:
  - Fixed Context `value` and callback instability in `src/context/ThemeContext.jsx`, `src/context/FavoritesContext.jsx`, and `src/context/ToastContext.jsx`.
  - Memoized list cards (`PlanetCard.jsx`, `ConstellationCard.jsx`, `StatCard.jsx`, `FeatureCard.jsx`).
  - Debounced + memoized filtering in `src/pages/Planets.jsx`, `src/pages/Constellations.jsx`, `src/pages/MissionLog.jsx`.
- **Viva Questions & Answers**:
  1. **Q: What happens if `ToastContext` recreates its `toast` object on every render?**
     **A:** Every component reading `{ toast }` (such as `FavoritesProvider`) receives a new reference when a toast appears/disappears and unnecessarily re-renders. Memoizing `toast` with `useMemo` keeps its reference constant.

---

### 81. React Best Practices for Production-Ready Applications
- **Simple Theoretical Explanation**:
  Production React apps enforce separation of concerns (`config/`, `services/`, `hooks/`, `context/`, `components/`, `pages/`), declarative JSX instead of imperative DOM mutations, Error Boundaries for fault isolation, accessible HTML/ARIA attributes, and zero unused code/dependencies.
- **Actual Implementation Location**:
  - `src/components/ErrorBoundary.jsx` (isolates route crashes)
  - `src/components/PlanetCard.jsx` (replaced imperative `document.createElement` image fallback with declarative `useState`)
  - `src/data/defaultLogs.js` (shared default log fixture eliminating duplication)
  - `eslint.config.js` & `package.json` (removed unused `App.css` and unused `zustand` dependency)
- **Viva Questions & Answers**:
  1. **Q: Why use an `ErrorBoundary` around `<Routes>`?**
     **A:** Without an Error Boundary, a runtime error in a single lazy route unmounts the entire React application. `ErrorBoundary` catches render/lifecycle errors in its subtree and renders a recovery UI.

---

### 82. Mini Project: Develop a Tested Dashboard Component Set
- **Simple Theoretical Explanation**:
  A modular dashboard breaks complex telemetry and analytics into focused, reusable, testable presentation and container widgets with consistent loading, empty, and error states.
- **Actual Implementation Location**:
  - Page container: `src/pages/Dashboard.jsx` (route `/dashboard`)
  - Reusable widgets:
    - `src/components/dashboard/DashboardStatsGrid.jsx`
    - `src/components/dashboard/ISSTelemetrySummary.jsx`
    - `src/components/dashboard/PlanetInfoHighlights.jsx`
    - `src/components/dashboard/RecentMissionActivity.jsx`
    - `src/components/dashboard/SpaceActivitySummary.jsx`
    - `src/components/dashboard/QuickExplorationActions.jsx`
  - Tests: `src/components/dashboard/__tests__/DashboardWidgets.test.jsx` and `src/pages/__tests__/Dashboard.test.jsx`
- **Why Used**: Aggregates existing solar system data, local mission logs, Context favorites, quiz scores, and live ISS telemetry into one tested command view without inventing fake data.
- **How It Works Internally**: `Dashboard.jsx` derives statistics with `useMemo`, fetches ISS telemetry via `useFetch(fetchISSPosition, true)`, and passes stable memoized props and `useCallback` handlers down to `React.memo`-wrapped dashboard widgets.
- **Viva Questions & Answers**:
  1. **Q: How does `ISSTelemetrySummary` handle network failures?**
     **A:** It renders `Loader` while fetching, `ErrorMessage` with a Retry button if `useFetch` receives an error, `EmptyState` if no signal is present, and `fetchISSPosition` itself provides a clearly labeled offline simulated orbital fallback.

---

### 83. Build and Deployment Workflow
- **Simple Theoretical Explanation**:
  A standard front-end workflow validates code before release: **Lint** (`eslint`) -> **Test** (`jest`) -> **Build** (`vite build` into `dist/`) -> **Preview** (`vite preview`) -> **Deploy** static assets with SPA fallback routing (`vercel.json` / `netlify.toml`).
- **Actual Implementation Location**:
  - `package.json` scripts (`dev`, `build`, `lint`, `preview`, `test`, `test:watch`, `test:coverage`)
  - `vite.config.js`
  - `vercel.json`
  - `netlify.toml`
  - `README.md`
- **Viva Questions & Answers**:
  1. **Q: Why do SPAs need rewrite/redirect rules in `vercel.json` and `netlify.toml`?**
     **A:** Deep links like `/planets` or `/dashboard` are client-side React Router paths. Without rewriting `/* -> /index.html`, refreshing the browser directly on `/dashboard` returns a 404 from the static file host.

---

### 84. Environment Variables, Production Configuration, and Deployment on Vercel/Netlify
- **Simple Theoretical Explanation**:
  Environment variables separate configurable endpoints/keys from source code across local dev and production hosts. In Vite, only variables prefixed with `VITE_` are exposed via `import.meta.env`.
- **Actual Implementation Location**:
  - `.env.example` (documented template committed to Git)
  - `.gitignore` (ignores `.env`, `.env.local`, `.env.*.local`)
  - `src/config/env.js` (reads `import.meta.env` with safe fallback defaults)
  - `src/services/spaceApi.js` (consumes `ENV.ISS_API_URL`, `ENV.NASA_APOD_URL`, `ENV.NASA_API_KEY`)
  - `vercel.json` & `netlify.toml`
- **Relevant Code Snippet** (`src/config/env.js`):
  ```js
  const metaEnv = import.meta.env || {};
  export const ENV = {
    APP_NAME: metaEnv.VITE_APP_NAME || 'Space Explorer',
    ISS_API_URL: metaEnv.VITE_ISS_API_URL || 'https://api.wheretheiss.at/v1/satellites/25544',
    NASA_APOD_URL: metaEnv.VITE_NASA_APOD_URL || 'https://api.nasa.gov/planetary/apod',
    NASA_API_KEY: metaEnv.VITE_NASA_API_KEY || 'DEMO_KEY',
  };
  ```
- **Why Used**: Keeps configuration flexible across environments while ensuring the app still works seamlessly without `.env` via safe defaults and never leaks private secrets.
- **How It Works Internally**: During `vite build`, Vite statically replaces `import.meta.env.VITE_*` references with string literals from the build environment (local `.env.local` or Vercel/Netlify dashboard variables).
- **Viva Questions & Answers**:
  1. **Q: Why must you NEVER put private API secrets in `VITE_*` variables?**
     **A:** Because Vite bundles `VITE_*` values directly into public client-side JavaScript that anyone can inspect in browser DevTools.

---

# Part 5: Final Capstone Project (Topics 85–90) *(Newly Implemented)*

### 85. Final Capstone Project Planning and Requirement Analysis
- **Objective**: Extend **Celestial Odyssey — Space Explorer** from a Topics 1–72 React app into a tested, optimized, production-ready platform covering Topics 1–90 without breaking any existing pages or cosmic styling.
- **Functional Requirements**:
  - Preserve existing routes (`/`, `/planets`, `/planet/:id`, `/constellations`, `/iss`, `/apod`, `/mission-log`, `/quiz`, `/favorites`, `/about`, `*`).
  - Add an integrated **Space Exploration Dashboard** (`/dashboard`) powered by existing planetary, constellation, quiz, mission log, favorites, and ISS telemetry data.
  - Provide automated **Jest + React Testing Library** coverage across components, hooks, pages, and routing.
- **Non-Functional Requirements**:
  - Route-level code splitting (`React.lazy` + `Suspense`) and targeted memoization.
  - WCAG-friendly accessibility (`skip-link`, `role="dialog"`, `role="status"`, `aria-label`s, `:focus-visible`).
  - Environment safety (`.env.example`, `.gitignore`) and Vercel/Netlify deployment readiness.

---

### 86. Project Architecture and Component Planning
- **Directory Structure**:
  - `src/config/env.js`: Environment configuration with safe defaults.
  - `src/services/spaceApi.js`: REST API fetchers (`fetchISSPosition`, `fetchNASA_APOD`) with `AbortSignal` and offline fallbacks.
  - `src/context/`: `ThemeContext.jsx`, `ToastContext.jsx`, `FavoritesContext.jsx`.
  - `src/hooks/`: `useDebounce.js`, `useFetch.js`, `useLocalStorage.js`, `useTheme.js`.
  - `src/components/`: Shared UI (`Navbar.jsx`, `Footer.jsx`, `Hero.jsx`, `PlanetCard.jsx`, `ConstellationCard.jsx`, `SearchBar.jsx`, `Pagination.jsx`, `Modal.jsx`, `Loader.jsx`, `ErrorMessage.jsx`, `EmptyState.jsx`, `ErrorBoundary.jsx`, `StatCard.jsx`, `FeatureCard.jsx`, `OrbitRadar.jsx`, `ThemeToggle.jsx`, `Toast.jsx`, `ToastContainer.jsx`).
  - `src/components/forms/`: `LogForm.jsx`, `InputField.jsx`, `SelectField.jsx`, `TextAreaField.jsx`.
  - `src/components/dashboard/`: `DashboardStatsGrid.jsx`, `ISSTelemetrySummary.jsx`, `PlanetInfoHighlights.jsx`, `RecentMissionActivity.jsx`, `SpaceActivitySummary.jsx`, `QuickExplorationActions.jsx`.
  - `src/pages/`: `Home.jsx`, `Dashboard.jsx`, `Planets.jsx`, `PlanetDetail.jsx`, `Constellations.jsx`, `ISS.jsx`, `APOD.jsx`, `MissionLog.jsx`, `Quiz.jsx`, `Favorites.jsx`, `About.jsx`, `NotFound.jsx`.
  - `src/**/__tests__/` & `src/__tests__/`: Organized unit, UI, and integration tests.

- **Component Hierarchy**:
  ```text
  App (ThemeProvider -> ToastProvider -> FavoritesProvider -> BrowserRouter)
   └── AppRoutes
        ├── SkipLink (#main-content)
        ├── Navbar (NavLinks + Favorites Badge + ThemeToggle)
        ├── <main> -> ErrorBoundary -> Suspense (Loader) -> Routes
        │    ├── /                -> Home (eager)
        │    ├── /dashboard       -> Dashboard (lazy)
        │    │    ├── DashboardStatsGrid -> StatCard[]
        │    │    ├── ISSTelemetrySummary
        │    │    ├── RecentMissionActivity
        │    │    ├── SpaceActivitySummary
        │    │    ├── PlanetInfoHighlights
        │    │    └── QuickExplorationActions
        │    ├── /planets         -> Planets (lazy) -> SearchBar + PlanetCard[]
        │    ├── /planet/:id      -> PlanetDetail (lazy)
        │    ├── /constellations  -> Constellations (lazy) -> Pagination + ConstellationCard[] + Modal
        │    ├── /iss             -> ISS (lazy) -> OrbitRadar
        │    ├── /apod            -> APOD (lazy) -> Modal
        │    ├── /mission-log     -> MissionLog (lazy) -> Pagination + Modal(LogForm)
        │    ├── /quiz            -> Quiz (lazy)
        │    ├── /favorites       -> Favorites (lazy)
        │    ├── /about           -> About (lazy)
        │    └── *                -> NotFound (lazy)
        ├── Footer
        └── ToastContainer -> Toast[]
  ```

---

### 87. Capstone Implementation and Feature Integration
- Integrated `/dashboard` into `src/App.jsx`, `src/components/Navbar.jsx`, and `src/components/Footer.jsx`.
- Shared `DEFAULT_MISSION_LOGS` via `src/data/defaultLogs.js` so `MissionLog.jsx` and `Dashboard.jsx` operate on a single consistent dataset and `celestial_mission_logs` storage key.
- Connected `Dashboard.jsx` to `FavoritesContext`, `useLocalStorage`, `useFetch(fetchISSPosition, true)`, `planetsData.json`, `constellationsData.json`, and `quizData.json`.

---

### 88. Code Review, Debugging, and Error Handling
During a full codebase review, the following real bugs and architectural issues were identified and resolved:
1. **Quiz Personal Best Double-Count Bug (`src/pages/Quiz.jsx`)**: `handleSubmitAnswer` already incremented `score`, and `handleNextQuestion` added `1` a second time when updating `highScore` (allowing `11 / 10`). Fixed to compare `score > highScore` directly.
2. **Broken Reset Button in `MissionLog` (`src/components/EmptyState.jsx`)**: `MissionLog.jsx` passed `actionText` and `onAction` props, while `EmptyState.jsx` only read `onReset`. Updated `EmptyState.jsx` to support `actionText`, `onReset`, and `onAction`.
3. **Imperative DOM Fallback (`src/components/PlanetCard.jsx`)**: Replaced `document.createElement` inside `onError` with declarative React state (`const [imgError, setImgError] = useState(false)`).
4. **APOD Loading Race Condition (`src/pages/APOD.jsx`)**: Guarded `setApodData`, `setError`, and `setLoading(false)` with `abortControllerRef.current === controller` so aborted requests cannot clear loading state while a newer request is active.
5. **Timer Leak & Context Instability (`src/context/ToastContext.jsx`, `ThemeContext.jsx`, `FavoritesContext.jsx`)**: Memoized context values and callbacks, and tracked toast timeouts in a `Map` ref cleared on unmount.
6. **Runtime Error Recovery (`src/components/ErrorBoundary.jsx`)**: Wrapped lazy routes in `ErrorBoundary` with a reload/home recovery screen.
7. **Unused Boilerplate Cleanup**: Removed unused template `src/App.css` and unused `zustand` dependency from `package.json`.

---

### 89. UI Polishing, Responsiveness, Accessibility, and Performance Improvements
- **Accessibility**:
  - Added `.skip-link` in `src/styles/index.css` & `src/App.jsx` pointing to `#main-content`.
  - Added `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` in `src/components/Modal.jsx`.
  - Added `role="status"` and `aria-live="polite"` in `src/components/Loader.jsx`.
  - Added `aria-label` attributes to `<input>` / `<select>` controls in `SearchBar.jsx`, `Planets.jsx`, `Constellations.jsx`, `MissionLog.jsx`, and `APOD.jsx`, plus `aria-pressed` on favorite and filter toggle buttons.
- **Responsiveness**:
  - Adjusted `.nav-menu` spacing and moved the collapsible drawer breakpoint to `@media (max-width: 1023px)` in `src/styles/index.css` so all 9 navigation links adapt cleanly on tablets and phones.
- **Performance**:
  - Moved repeated `@keyframes` animations (`spin`, `slide-in`, `float`) out of component `<style>` tags into `src/styles/index.css`.
  - Applied route-level `React.lazy` + `Suspense`, Vite `manualChunks`, `loading="lazy"` on card images, and targeted `React.memo`/`useMemo`/`useCallback`.

---

### 90. Final Production Build and Deployment
- Verified ESLint (`npm run lint`), complete Jest + RTL suite (`npm test -- --watchAll=false`), and Vite production build (`npm run build`).
- Prepared production deployment configurations for **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`), environment template (`.env.example`), and complete setup/deployment documentation in `README.md`.
