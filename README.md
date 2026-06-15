# Antigravity Notes 🚀

A premium, offline-first notes management application built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite**.

Antigravity Notes offers a modern, high-performance note-taking environment featuring glassmorphism elements, micro-interactions, responsive styling, and native local storage data persistence.

---

## ✨ Features

- **Dynamic Card Customization**: Assign visually rich, color-coded themes (Lavender, Rose, Emerald, Amber, Blue) to individual notes to categorize them visually.
- **Categorization**: Tag notes with built-in categories (Personal, Work, Ideas, Todos, Important) to easily keep things organized.
- **Toggle Pinned Notes**: Keep critical notes at the very top of your feed with a simple pin toggle.
- **Live Search & Filter**: Filter through note titles and contents instantly via a clean sidebar search field and category sidebar selections.
- **Dynamic Stats Bar**: View dynamic counters reflecting total notes, categories, and organizational completion rates.
- **Robust Theme Control**: Built-in Light/Dark mode switcher, matching system defaults automatically and persisting your choice in localStorage.
- **Offline Data Persistence**: Automatically saves your drafts to the browser's `localStorage` so notes survive browser reloads.

---

## 🛠️ Technical Stack

- **Framework**: [React 19](https://react.dev)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Compiler & Bundler**: [Vite 8](https://vite.dev)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (Using native `@tailwindcss/vite` plugin without needing PostCSS)
- **Icons**: [Lucide React](https://lucide.dev)

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+) and [npm](https://www.npmjs.com) installed.

### 📥 Installation

1. Navigate to the project root:
   ```bash
   cd f1
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

### 💻 Running Development Server

To run the application locally with hot-module replacement (HMR):

```bash
npm run dev
```

The terminal will print the local server URL (usually `http://localhost:5173`). Open it in your web browser.

### 📦 Production Build

To compile and optimize the app for production deployment:

```bash
npm run build
```

This generates static assets inside the `dist/` directory, ready to be served by any static host.

To preview the built production app locally:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
├── src/
│   ├── assets/           # Default images & SVGs
│   ├── components/
│   │   ├── NoteCard.tsx  # Individual note styling and actions
│   │   ├── NoteForm.tsx  # Note creation interface, styling selection
│   │   └── Sidebar.tsx   # Searching, filtering, and stats panels
│   ├── App.css           # Custom CSS utilities (empty/placeholder)
│   ├── App.tsx           # Global state, search, and themes orchestration
│   ├── index.css         # Tailwind v4 import & custom font configurations
│   ├── main.tsx          # React bootstrapper
│   └── types.ts          # TypeScript models (Note, Category, Color themes)
├── index.html            # Entry point & Google Font loader
├── package.json          # Dependencies & scripts
└── tsconfig.json         # TypeScript configuration
```
