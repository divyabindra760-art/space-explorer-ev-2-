# Viva Preparation & Syllabus Alignment Guide
## Front End Engineering-II (25CSE0203) — Semester Project

This master reference guide maps all Front End Engineering-II course requirements (Topics 1–72) to exact code files, hooks, line locations, and implementation snippets within **Celestial Odyssey — Space Explorer**.

---

## Part 1: Core Topics (1–42)

### 1. HTML5 Semantic Tags
- **Locations**:
  - `<header>` & `<nav>` in [`src/components/Navbar.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Navbar.jsx)
  - `<main>` in [`src/App.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/App.jsx)
  - `<section>` & `<article>` in [`src/pages/Home.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Home.jsx) and [`src/components/Hero.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Hero.jsx)
  - `<footer>` in [`src/components/Footer.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Footer.jsx)
- **Viva Explanation**: "Semantic tags convey structural and contextual meaning to browsers, search engines, and assistive technologies (screen readers) rather than using generic `<div>` containers."

### 2. CSS Box Model
- **Locations**: [`src/styles/index.css`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/styles/index.css)
- **Implementation**: Box sizing reset (`*, *::before, *::after { box-sizing: border-box; }`), custom padding, margin auto centering, and design token variables (`--radius-lg: 20px`).

### 3. CSS Flexbox
- **Locations**: [`src/styles/index.css`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/styles/index.css), [`src/components/Navbar.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Navbar.jsx)
- **Implementation**: Responsive 1D layouts using `display: flex`, `justify-content: space-between`, `align-items: center`, and `gap: 1.25rem`.

### 4. CSS Grid
- **Locations**: [`src/styles/index.css`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/styles/index.css), [`src/pages/Planets.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Planets.jsx), [`src/pages/MissionControl.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionControl.jsx)
- **Implementation**: 2D responsive grid layouts using `.grid-cols-4 { grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }` and `.grid-cols-2`.

### 5. CSS Media Queries (Mobile-First Responsive Design)
- **Locations**: [`src/styles/index.css`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/styles/index.css)
- **Implementation**: Responsive breakpoints at `@media (max-width: 1023px)` (tablet) and `@media (max-width: 767px)` (mobile drawer navigation and single-column card grids).

### 6. JavaScript ES6+ Features
- **Locations**: Across all project files.
- **Implementation**: Arrow functions `() => {}`, template literals, destructuring `const { favoritesCount } = useFavorites()`, spread operator `[...prev, newItem]`, rest parameters, and default arguments.

### 7. Fetch API
- **Locations**: [`src/services/spaceApi.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/services/spaceApi.js)
- **Implementation**: Native browser `fetch()` for retrieving live ISS telemetry coordinates and NASA Astronomy Picture of the Day.

### 8. Async / Await & Promises
- **Locations**: [`src/services/spaceApi.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/services/spaceApi.js), [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js)
- **Implementation**: Asynchronous function declarations handling Promise resolution and `try...catch` error propagation.

### 9. JSON (JavaScript Object Notation)
- **Locations**: [`src/data/planetsData.json`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/data/planetsData.json), [`src/data/constellationsData.json`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/data/constellationsData.json), [`src/data/quizData.json`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/data/quizData.json)
- **Implementation**: Static serialized data structures for planetary physics, star catalog constellations, and space trivia questions.

### 10. Browser Local Storage
- **Locations**: [`src/hooks/useLocalStorage.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useLocalStorage.js)
- **Implementation**: Key-value string serialization (`window.localStorage.getItem` and `setItem`) persisting user preferences across browser restarts.

### 11. React Components
- **Locations**: `src/components/` and `src/pages/`
- **Implementation**: Modular, single-responsibility functional components.

### 12. React Props
- **Locations**: [`src/components/PlanetCard.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/PlanetCard.jsx), [`src/components/Pagination.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Pagination.jsx)
- **Implementation**: Unidirectional data flow passing data and callback handlers (`planet={planet}`, `onPageChange={setCurrentPage}`).

### 13. React State (useState)
- **Locations**: [`src/pages/Quiz.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Quiz.jsx), [`src/pages/Planets.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Planets.jsx)
- **Implementation**: Component-level state tracking active question indices, score counters, modal visibility, and filter parameters.

### 14. useEffect Hook & Lifecycle Management
- **Locations**: [`src/pages/ISS.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/ISS.jsx), [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js)
- **Implementation**: Side-effect execution on mount, synchronizing state with timers, and returning mandatory cleanup functions (`clearInterval`, `abort()`).

### 15. useRef Hook
- **Locations**: [`src/components/SearchBar.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/SearchBar.jsx), [`src/components/OrbitRadar.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/OrbitRadar.jsx), [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js)
- **Implementation**: Direct DOM references for canvas drawing and input focus, as well as mutable instance values across renders (e.g. `abortControllerRef`, `requestIdRef`).

### 16. useMemo Hook
- **Locations**: [`src/pages/Planets.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Planets.jsx), [`src/pages/Constellations.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Constellations.jsx), [`src/pages/MissionLog.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionLog.jsx)
- **Implementation**: Memoizing filtered and sorted celestial lists to avoid heavy re-filtering on un-related renders.

### 17. useCallback Hook
- **Locations**: [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js), [`src/context/FavoritesContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/FavoritesContext.jsx), [`src/context/ToastContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/ToastContext.jsx)
- **Implementation**: Memoizing function references across re-renders to prevent unnecessary dependency invalidation in child components and effects.

---

## Part 2: Advanced Topics (43–72)

### 18. React Context API & Provider Pattern (Topics 43–47)
- **Locations**:
  - [`src/context/FavoritesContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/FavoritesContext.jsx)
  - [`src/context/ThemeContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/ThemeContext.jsx)
  - [`src/context/ToastContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/ToastContext.jsx)
  - Root wrapping in [`src/App.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/App.jsx)
- **Viva Explanation**:
  > "Context API eliminates prop drilling by allowing state and functions to be provided at the top level and consumed anywhere in the component tree via `useContext`. In our project, `FavoritesContext` synchronizes bookmarked planets, constellations, and APOD pictures in real time with the Navbar badge without manual prop threading."

### 19. Controlled Forms & Reusable Form Field Components (Topics 48–52)
- **Locations**:
  - [`src/components/forms/InputField.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/forms/InputField.jsx)
  - [`src/components/forms/SelectField.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/forms/SelectField.jsx)
  - [`src/components/forms/TextAreaField.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/forms/TextAreaField.jsx)
  - [`src/components/forms/LogForm.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/forms/LogForm.jsx)
- **Implementation**: Controlled inputs binding `value` to state and `onChange` to handler functions, complete with live character counters, dynamic option mapping, and form resets on submission.

### 20. Client-Side Form Validation & Error State Tracking (Topics 53–56)
- **Locations**:
  - [`src/pages/AstronautProfile.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/AstronautProfile.jsx)
  - [`src/components/forms/LogForm.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/forms/LogForm.jsx)
- **Implementation**:
  - Required field checks, regex email validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), minimum character lengths, passcode confirmation matching, and future-date prevention.
  - Touched state tracking (`touched[field]`) so validation error banners appear only after user interaction or submit attempt.

### 21. Full CRUD Operations with Immutable State Updates (Topics 57–60)
- **Locations**: [`src/pages/MissionLog.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionLog.jsx)
- **Implementation**:
  - **Create**: Spread operator `[newItem, ...prev]`
  - **Read**: Dynamic listing with search, category filtering, and date/title sorting
  - **Update**: Array mapping `prev.map(item => item.id === targetId ? updatedItem : item)`
  - **Delete**: Array filtering `prev.filter(item => item.id !== targetId)` with user confirmation dialog

### 22. Protected Routes & Declarative Route Guards (Topics 61–64)
- **Locations**:
  - [`src/components/ProtectedRoute.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/ProtectedRoute.jsx)
  - Route wrapper in [`src/App.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/App.jsx)
  - Target dashboard in [`src/pages/MissionControl.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionControl.jsx)
- **Viva Explanation**:
  > "`ProtectedRoute` inspects the client-side clearance status in storage. If not authenticated/registered, it declaratively redirects to `/astronaut-profile` using React Router's `<Navigate replace state={{ from: location }} />`, saving the attempted route so the user can be redirected back after registration."

### 23. Performance Optimization: Debounced Search (Topics 65–66)
- **Locations**:
  - Custom hook: [`src/hooks/useDebounce.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useDebounce.js)
  - Consumed in [`src/pages/Planets.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Planets.jsx), [`src/pages/Constellations.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Constellations.jsx), and [`src/pages/MissionLog.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionLog.jsx)
- **Viva Explanation**:
  > "Debouncing delays the expensive filtering calculation until the user pauses typing (e.g. 300ms). The input element receives keystrokes immediately without freezing the UI, and any previous timer is cancelled via `clearTimeout` in the hook cleanup function."

### 24. Network Request Cancellation & AbortController (Topics 67–68)
- **Locations**:
  - [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js)
  - [`src/services/spaceApi.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/services/spaceApi.js)
  - [`src/pages/APOD.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/APOD.jsx)
- **Viva Explanation**:
  > "When a user changes date queries rapidly, previous network requests are still in-flight. We pass an `AbortSignal` to `fetch()`. If a new request begins or the component unmounts, `abortController.abort()` cancels the stale request and prevents race conditions and memory leaks."

### 25. API Retry Mechanism & Telemetry Fallback (Topic 69)
- **Locations**:
  - [`src/hooks/useFetch.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/hooks/useFetch.js)
  - [`src/components/ErrorMessage.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/ErrorMessage.jsx)
  - [`src/pages/APOD.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/APOD.jsx)
  - [`src/pages/ISS.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/ISS.jsx)
- **Implementation**: Bounded retry counter (`retryCount < maxRetries`), manual Retry buttons on failure states, and clear labeling distinguishing live telemetry from offline simulated orbital calculations.

### 26. UI Toast Notification System (Topic 70)
- **Locations**:
  - Context: [`src/context/ToastContext.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/context/ToastContext.jsx)
  - Container: [`src/components/ToastContainer.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/ToastContainer.jsx)
  - Single Toast: [`src/components/Toast.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Toast.jsx)
- **Implementation**: Auto-dismissing stacked notification queue supporting `success`, `error`, `info`, and `warning` types, manual dismissal buttons, and accessible `role="status"` markup.

### 27. Numbered Pagination & Data Windowing (Topic 71)
- **Locations**:
  - Reusable component: [`src/components/Pagination.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/components/Pagination.jsx)
  - Integrated into: [`src/pages/Constellations.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/Constellations.jsx) and [`src/pages/MissionLog.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionLog.jsx)
- **Implementation**: Calculating `totalPages = Math.ceil(total / itemsPerPage)`, slicing arrays `items.slice(start, start + itemsPerPage)`, dynamic items-per-page selector, disabled boundary buttons, and automatic page reset to 1 on filter change.

### 28. External State Management with Zustand (Topic 72)
- **Locations**:
  - Store: [`src/store/useMissionStore.js`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/store/useMissionStore.js)
  - Dashboard Consumer: [`src/pages/MissionControl.jsx`](file:///C:/Users/Hp/OneDrive/Desktop/Space-Explorer-main/src/pages/MissionControl.jsx)
- **Key Viva Comparison: Context API vs Zustand**:
  | Criteria | React Context API | Zustand Store |
  | :--- | :--- | :--- |
  | **Provider Required?** | Yes (`<FavoritesProvider>`) | No provider needed; import store directly |
  | **Re-render Scope** | All consumers re-render on value change unless memoized | Atomic selector subscriptions (`useMissionStore(s => s.alertLevel)`); only re-renders when selected slice changes |
  | **Best Used For** | App-wide cross-cutting state (Theme, Auth, Favorites, Toast) | Complex, high-frequency, or decoupled state (Subsystem telemetry, game loops, audio controls) |
  | **Boilerplate** | Moderate (createContext + useContext + Provider) | Minimal (`create((set, get) => ({ ... }))`) |

---

## Part 3: Top Viva Questions & Model Answers

1. **Q: Why did you use both Context API and Zustand in your project?**
   - **Answer:** "We used React Context API for application-wide concerns like Theme, User Favorites, and Toast notifications where components throughout the tree need simple access to common state. We incorporated Zustand specifically for Mission Control's simulated subsystem telemetry to demonstrate external store architecture and atomic selectors, showing that components only re-render when their specific state slice updates."

2. **Q: How does your ProtectedRoute work?**
   - **Answer:** "The `ProtectedRoute` component checks for an active astronaut registration flag in browser storage. If absent, it renders `<Navigate to="/astronaut-profile" state={{ from: location }} replace />` which declaratively reroutes the user while remembering their intended destination."

3. **Q: What is the benefit of `useDebounce`?**
   - **Answer:** "Without debouncing, every single keystroke triggers array filtering and re-rendering of all cards. `useDebounce` postpones the filter evaluation until the user has stopped typing for 300ms, keeping the input field immediately responsive while dramatically reducing CPU overhead."

4. **Q: Why is `AbortController` important when fetching APIs in React?**
   - **Answer:** "If a user navigates between pages or rapidly steps through dates in the NASA APOD viewer, previous fetch requests might complete after a newer request has already finished. This race condition could cause stale data to overwrite fresh data. Calling `controller.abort()` in the `useEffect` cleanup function cancels the earlier HTTP request."

5. **Q: How does your application ensure accessibility?**
   - **Answer:** "We use semantic tags (`<header>`, `<nav>`, `<main>`, `<footer>`), visible `:focus-visible` styling, accessible form labels with `htmlFor` and `id`, `aria-invalid` and `aria-describedby` for validation errors, `aria-current="page"` on active pagination buttons, and `role="status"` with `aria-live="polite"` on toast notifications."
