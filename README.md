# Tuf_Calendar

A high-fidelity, interactive web application built to merge the brutalist aesthetics of a physical editorial calendar with a sleek, digital workflow. It allows users to meticulously select date intervals, draft editorial fragments, attach media, and organize structural notes seamlessly.

---

## ✨ Features

- **Interactive Calendar Grid**: Dynamic month generation with robust multi-day range selection and intelligent visual state highlighting (Start, End, span bounds).
- **Premium Glassmorphism Aesthetic**: Merges a dark, textured brutalist background with highly polished, translucent glass surfaces, heavy blur effects, and vibrant orange (`#f26522`) contrasts.
- **Editorial Notes Engine**: Add, read, and delete specific notes bound tightly to focused date intervals.
- **Rich Media Embeds**: Seamlessly upload and attach image files to notes, featuring completely responsive layout adjustments and inline thumbnails.
- **Fluid UI Animations**: Powered by Framer Motion, layout transitions (such as sidebar collapsing and grid shifting) are fully hardware-accelerated using natural spring-physics mechanisms.
- **Adaptive Responsive Layout**: 
  - On **Desktop**: A gapless, full-height dual-pane layout providing immediate access to both the calendar and selected notes.
  - On **Mobile**: The UI elegantly condenses, swapping the persistent side-panel for a fluid Bottom-Sheet Drawer triggered by a Floating Action Button (FAB).

---

## 🛠️ Tech Stack

- **Framework**: `Next.js 15` (App Router)
- **Library**: `React 19`
- **Language**: `TypeScript` (Strict typings applied specifically to component interfaces and data structures)
- **Styling**: `Tailwind CSS v4` (Employing the brand new `@theme` token variables via `globals.css`)
- **Animation**: `Framer Motion` (Leveraging `AnimatePresence` and `layout` props for complex conditional renders)
- **Icons**: Google Material Symbols

---

## 🏗️ Architecture & Design Choices

Behind the visual polish is a strictly modular and maintainable internal architecture:

1. **Scalable Component Refactoring**: Instead of a monolithic `page.tsx`, the application logic is fractured into independent, focused segments:
   - `CalendarGrid`: Handles the dense mathematical rendering of days, padding, and intervals.
   - `SelectedNotesPanel`: The expansive desktop side-panel logic.
   - `NotesDrawer`: The conditional bottom-sheet overlay orchestration for note creation and mobile views.
2. **State Orchestration**: Complex state logic (`notes`, `selection`, `isNotesDrawerOpen`) is handled at the highest level of the DOM tree (`page.tsx`) and passed down strictly via pure React Props. No bulky global contexts were used.
3. **Data/Utility Decoupling**: Static logic, such as date calculation formulas (`getDaysInMonth`) and Typescript interfaces (`Note`), have been extracted entirely into `/src/utils/` and `/src/types/` respectively, keeping our visual components incredibly lean.

---

## 🚀 Running the Project Locally

To run this Next.js project on your local machine:

**1. Clone the repository and navigate into it**
```bash
git clone <your-repo-url>
cd tuf_calendar
```

**2. Install all dependencies**
```bash
npm install
# or
yarn install
```

**3. Launch the development server**
```bash
npm run dev
# or
yarn dev
```

**4. Explore the Calendar**
Open [http://localhost:3000](http://localhost:3000) in your nearest browser. Click around to begin tracking your editorial flow!
