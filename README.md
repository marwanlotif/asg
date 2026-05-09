# DSA Visualizer

An interactive, step-by-step algorithm learning web application built with React + Tailwind CSS.

## Features

- 🔢 **5 Sorting Algorithms**: Bubble, Selection, Insertion, Merge, Quick Sort
- 🔍 **2 Searching Algorithms**: Linear Search, Binary Search
- 🎨 **Color-coded visualization** with animated bars and search cells
- 📖 **Plain-English step explanations** for every action
- 💻 **Code panel** with Pseudocode & C++ tabs + active line highlighting
- 🌙 **Light/Dark mode** persisted to localStorage
- 📱 **Fully responsive** — works on mobile, tablet, desktop

## Quick Start

### Development

```bash
cd frontend
npm install
npm run dev
```

### Production with Docker

```bash
# From root — single command to run everything
docker-compose up --build
```

App will be available at `http://localhost:3000`

## Project Structure

```
dsa-visualizer/
├── frontend/              ← React app
│   ├── src/
│   │   ├── algorithms/    ← Step generator functions (pure JS)
│   │   ├── components/    ← UI components
│   │   ├── pages/         ← AlgorithmPage
│   │   ├── data/          ← algorithmsMetadata.js (code, complexities)
│   │   └── hooks/         ← useVisualizer.js
│   ├── Dockerfile
│   └── nginx.conf
├── backend/               ← Reserved for V2 (empty)
├── docker-compose.yml
└── README.md
```

## Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v4 |
| Syntax Highlighting | react-syntax-highlighter |
| Containerization | Docker + nginx |
