#  Product Requirements Document (PRD)
## DSA Visualizer — Algorithm Learning Web App

---

## 1. Overview

| Field | Detail |
|---|---|
| **Product Name** | DSA Visualizer |
| **Type** | Web Application |
| **Platform** | Browser-only (Desktop & Mobile Web) |
| **Monetization** | Free Forever |
| **Auth** | None — fully public, no login required |
| **Theme** | Light & Dark mode with toggle |
| **Stack** | React + Tailwind CSS |
| **Launch Timeline** | Single-day AI-assisted build (precise execution required) |

---

## 2. Problem Statement

Students, interview candidates, and educators struggle to understand how sorting and searching algorithms work purely from textbooks or static diagrams. There is a need for an interactive, visual, step-by-step tool that makes DSA concepts intuitive and engaging — for free, with zero friction.

---

## 3. Goals & Success Metrics

### Goals
- Make DSA algorithms visually understandable for all skill levels
- Allow users to input their own data and see algorithms run on it
- Provide code-level insight (pseudocode + C++) alongside the visualization
- Narrate each step in plain English so learners understand the "why"

### Success Metrics
| Metric | Target |
|---|---|
| Time to first visualization | < 10 seconds from landing |
| Algorithms supported at launch | 6 |
| Step explanation clarity rating | ≥ 4.5 / 5 (user survey) |
| Bounce rate | < 40% |
| Mobile web usability score | ≥ 85 (Lighthouse) |

---

## 4. Target Audience

| Segment | Description |
|---|---|
| **Beginners** | Students learning DSA for the first time, need visual + plain English explanation |
| **Interview Preppers** | CS students who want to deeply understand algorithm mechanics before interviews |
| **Educators** | Teachers who want a live demo tool to show algorithms in class |

---

## 5. Algorithms Supported (V1)

### Sorting Algorithms
| # | Algorithm | Complexity (Time) | Complexity (Space) |
|---|---|---|---|
| 1 | Bubble Sort | O(n²) | O(1) |
| 2 | Selection Sort | O(n²) | O(1) |
| 3 | Insertion Sort | O(n²) | O(1) |
| 4 | Merge Sort | O(n log n) | O(n) |
| 5 | Quick Sort | O(n log n) avg | O(log n) |

### Searching Algorithms
| # | Algorithm | Complexity (Time) | Complexity (Space) |
|---|---|---|---|
| 6 | Linear Search | O(n) | O(1) |
| 7 | Binary Search | O(log n) | O(1) |

---

## 6. Core Features

### 6.1 Array Input
- User types a custom comma-separated array (e.g. `5, 3, 8, 1, 9`)
- Input validation: numbers only, max 20 elements for visual clarity
- "Generate Random Array" button for quick start
- For search algorithms: additional input field for the target value

### 6.2 Step-by-Step Visualization
- Array rendered as animated bars (sorting) or highlighted cells (searching)
- Color coding system:
  - 🟡 **Yellow** — Currently comparing elements
  - 🔴 **Red** — Elements being swapped / target not found
  - 🟢 **Green** — Sorted / found element
  - ⚪ **Gray** — Unsorted / unvisited elements
- Navigation controls:
  - **« Prev** — Go back one step
  - **Next »** — Advance one step
  - **Reset** — Return to initial state
  - **Auto Play** — Runs through all steps automatically with speed slider (0.5x → 2x)

### 6.3 Code Panel
- Two tabs: **Pseudocode** and **C++ Source Code**
- The code displayed is **pre-written and hardcoded per algorithm** — the user never writes or provides any code; they only input the array
- Each algorithm has its own static C++ implementation stored in `algorithmsMetadata.js`, displayed read-only in the panel
- The **current executing line is highlighted in real time** as the user steps through — mapped from the algorithm step index to the corresponding line number in the code
- Syntax highlighting applied to C++ code using `react-syntax-highlighter` (Prism theme)
- Copy-to-clipboard button to let users copy the full C++ code

### 6.4 Step Explanation Panel
- Plain English description of what is happening at each step
- Located below or beside the visualization
- Examples:
  - *"Comparing 5 and 3 — since 5 > 3, we swap them."*
  - *"The pivot is 8. All elements less than 8 go left, greater go right."*
  - *"Element 7 found at index 4!"*

### 6.5 Algorithm Info Card
- Shown when an algorithm is selected
- Includes: description, time complexity, space complexity, best use case, and stability

### 6.6 Light / Dark Mode Toggle
- Toggle button in the navbar
- Persisted in localStorage so preference is remembered across sessions
- Smooth CSS transition between modes

---

## 7. User Flow

```
Landing Page
    │
    ▼
Select Algorithm (sidebar or top nav)
    │
    ▼
Input Array (+ target value for search)
    │
    ▼
Click "Visualize"
    │
    ▼
┌───────────────────────────────────────────┐
│  Visualization Panel (bars / cells)       │
│  Code Panel (Pseudocode / C++ tab)        │
│  Step Explanation Panel                   │
│  Controls: Prev | Next | Auto | Reset     │
└───────────────────────────────────────────┘
    │
    ▼
User steps through or auto-plays algorithm
    │
    ▼
Algorithm completes → Success state shown
    │
    ▼
User can reset, change input, or pick new algorithm
```

---

## 8. UI Layout

### Desktop Layout (1280px+)
```
┌─────────────────────────────────────────────────────┐
│  NAVBAR: Logo | Algorithm Selector |  Theme Toggle │
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│  Algorithm   │      Visualization Panel             │
│  Info Card   │      (Bars / Cells Animation)        │
│              │                                      │
│  - Name      ├──────────────────────────────────────┤
│  - Time O()  │  Controls: « Prev | ▶ Play | Next »  │
│  - Space O() ├────────────────┬─────────────────────┤
│  - Stable?   │  Code Panel    │  Step Explanation   │
│              │  [Pseudo][C++] │  "Currently doing…" │
└──────────────┴────────────────┴─────────────────────┘
```

### Mobile Layout (< 768px)
- Single column, stacked vertically
- Algorithm selector becomes a dropdown
- Code panel collapses into an expandable accordion

---

## 9. Technical Architecture

### Frontend
| Layer | Technology |
|---|---|
| Framework | React 18 |
| Styling | Tailwind CSS v3 |
| Animations | CSS transitions + React state-driven rendering |
| Syntax Highlighting | `react-syntax-highlighter` (Prism theme) |
| State Management | React `useState` / `useReducer` (no Redux needed) |
| Routing | React Router v6 (one route per algorithm) |
| Theme | Tailwind dark mode class strategy + localStorage |

### Algorithm Engine
- Each algorithm is implemented as a **step generator** — a pure function that takes an array and returns an array of snapshots (states)
- Each snapshot contains: array state, highlighted indices, swap info, and explanation string
- This decouples the algorithm logic from the UI entirely

### Monorepo Project Structure

The project is organized as a **monorepo** from day one to be backend-ready. All frontend code lives inside `frontend/`. When a backend is needed in the future, a `backend/` folder is created at the root level — no restructuring required.

```
dsa-visualizer/                        ← root of the monorepo
├── frontend/                          ← all React app code lives here
│   ├── public/
│   ├── src/
│   │   ├── algorithms/                ← step generator functions (pure JS)
│   │   │   ├── bubbleSort.js
│   │   │   ├── selectionSort.js
│   │   │   ├── insertionSort.js
│   │   │   ├── mergeSort.js
│   │   │   ├── quickSort.js
│   │   │   ├── linearSearch.js
│   │   │   └── binarySearch.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── AlgorithmInfoCard.jsx
│   │   │   ├── ArrayInput.jsx
│   │   │   ├── VisualizationPanel.jsx
│   │   │   ├── BarChart.jsx
│   │   │   ├── Controls.jsx
│   │   │   ├── CodePanel.jsx
│   │   │   └── StepExplanation.jsx
│   │   ├── pages/
│   │   │   └── AlgorithmPage.jsx
│   │   ├── data/
│   │   │   └── algorithmsMetadata.js  ← hardcoded C++ code, pseudocode,
│   │   │                                 complexities, descriptions per algo
│   │   ├── hooks/
│   │   │   └── useVisualizer.js       ← step navigation logic
│   │   └── App.jsx
│   ├── Dockerfile                     ← containerizes the frontend
│   ├── .dockerignore
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                           ← NOT created in V1, reserved for future
│   │                                    (e.g. user analytics, saved sessions,
│   │                                     AI step explanations API, etc.)
│   └── .gitkeep
│
├──               ← orchestrates all services
└── README.md
```

### Containerization



## 10. Implementation Plan (1-Day Build)

| Phase | Tasks | Time Estimate |
|---|---|---|
| **Phase 1 — Setup** | Init monorepo structure, create `frontend/` folder, init React app, install Tailwind, set up routing, dark mode, write `Dockerfile` + `docker-compose.yml` | 1.5 hours |
| **Phase 2 — Algorithm Engine** | Implement all 7 algorithm step generators with explanations | 2.5 hours |
| **Phase 3 — Core UI** | Build Navbar, ArrayInput, VisualizationPanel, BarChart, Controls | 2 hours |
| **Phase 4 — Code & Info Panels** | Build CodePanel with syntax highlighting + AlgorithmInfoCard | 1.5 hours |
| **Phase 5 — Integration** | Wire `useVisualizer` hook, connect all components, test flows | 1.5 hours |
| **Phase 6 — Polish** | Animations, responsive layout, dark mode, edge case handling | 1.5 hours |
| **Total** | | **~10.5 hours** |

---

## 11. Edge Cases & Validation

| Case | Handling |
|---|---|
| Empty array input | Show inline error: "Please enter at least 2 elements" |
| Non-numeric input | Block non-numeric characters, show error |
| Array > 20 elements | Warn user, truncate or reject |
| Binary search on unsorted array | Auto-sort first and notify user |
| Single element array | Show "Already sorted" message immediately |
| Target not found (search) | Show "Element not found" in explanation panel |

---

## 12. Out of Scope (V1)

- User accounts or saved sessions
- Graph algorithms (BFS, DFS, Dijkstra)
- Tree visualizations
- Backend / API
- Multiple language support (multilingual)
- Shareable links to specific visualizations
- Quizzes or practice problems

---

## 13. Future Roadmap (V2+)

| Feature | Priority |
|---|---|
| Add graph & tree algorithms | High |
| Shareable visualization links | High |
| Speed control (slow/fast) | Medium |
| Quiz mode — guess the next step | Medium |
| Multi-language code (Python, Java) | Medium |
| Embed mode for educators | Low |
| Arabic language support | Low |

---

## 14. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Page load time | < 2 seconds |
| First animation render | < 500ms after "Visualize" click |
| Browser support | Chrome, Firefox, Safari, Edge (latest 2 versions) |
| Accessibility | WCAG 2.1 AA (keyboard nav, ARIA labels, contrast ratios) |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |

| Containerization | Docker + docker-compose, single command to run (`docker-compose up --build`) |

---

*PRD Version: 1.1 — Updated May 2026*