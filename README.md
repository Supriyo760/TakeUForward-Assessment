# 🗓️ Interactive Wall Calendar Component

A high-fidelity React/Next.js calendar component that translates the aesthetic of a physical wall calendar into a digital, interactive experience.

---

## 🚀 Getting Started

To run the project locally on your machine, follow these steps:

### 1. Installation
Clone the repository and run the setup command:
```bash
npm install
```

### 2. Development Mode
Start the development server:
```bash
npm run dev
```

### 3. Build & Production
Analyze and build the project for deployment:
```bash
npm run build
npm run start
```

Open your browser to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🎨 Design Philosophy & Features

Inspired by tactile wall calendars, this component focuses on **spatial hierarchy** and **responsive interactivity**:

### ✨ **Core Experience**
- **Wall Calendar Aesthetic**: Detailed CSS-based spiral binder, "hanging" wall shadows, and a clean hero-banner layout.
- **Day Range Selector**: Select a start and end date with intuitive click interactions and a dynamic, theme-colored range highlight.
- **Integrated Notes Section**: A per-month notepad — notes are automatically filtered to the month you're viewing, shown with their attached date range header. All notes are persisted in **`localStorage`**, surviving page reloads without a backend.
- **Jump to Any Month/Year**: Click the month/year label in the navigation bar to open an inline dropdown picker — step through years and click any month to jump there instantly.
- **Fully Responsive**: Seamlessly adapts from a wide desktop side-by-side view to a vertically stacked layout on mobile.

### 💎 **Stand-Out Features**
- **Dynamic Themes**: Three distinct themes (Alpine Peaks, Desert Dunes, Deep Forest) that swap hero imagery and automatically update the entire UI's accent color via CSS custom properties.
- **3D Page Flip Animation**: A custom CSS `perspective` + `rotateX` 3D animation when navigating between months.
- **Holiday Markers**: 50+ Indian and global holidays mapped across the calendar, marked with pulsing dots and hover tooltips with emoji names.
- **Month-Filtered Notes**: Notes created in June only appear when viewing June — the sidebar adapts dynamically to what month you're focused on.

---

## 🛠️ Technical Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript throughout |
| Styling | Vanilla CSS with custom CSS variables — no Tailwind |
| State | Custom hooks (`useCalendarState`, `useNotesState`) + React Context (`ThemeContext`) |
| Persistence | `localStorage` — no backend required |
| Icons | Lucide React |
| Date math | `date-fns` |

---

## ⚠️ Notes on Holiday Dates

Most **Hindu festivals** (Holi, Diwali, Janmashtami, etc.) follow the **lunar tithi calendar**, which means their Gregorian calendar dates shift each year by ±10–15 days.

The holiday markers in this component use **2026 approximate Gregorian dates**. For a production application, this would be replaced by a year-aware holiday API (e.g., Calendarific, Nager.Date) or a pre-computed multi-year lookup table.

---

## 🏗️ Component Architecture

```
src/
├── app/                        # Next.js App Router entry
│   ├── page.tsx                # Root page, wraps <Calendar> in <ErrorBoundary>
│   ├── layout.tsx              # Font loading (Inter), ThemeProvider
│   └── globals.css             # CSS reset, keyframes, body styling
│
├── components/
│   ├── ErrorBoundary.tsx       # Class-based error boundary for graceful recovery
│   └── Calendar/               # All calendar UI (co-located CSS)
│       ├── Calendar.tsx        # Orchestrator: layout + data flow
│       ├── HeroBanner.tsx      # Theme-aware hero image with decorative overlays
│       ├── SpiralBinder.tsx    # Decorative spiral rings + wall hook
│       ├── MonthNavigation.tsx # Prev/Next + month-year picker + theme selector
│       ├── CalendarGrid.tsx    # Date grid with range selection + holiday markers
│       ├── NotesPanel.tsx      # Month-filtered notes CRUD
│       └── Calendar.css        # All component styles (~750 lines)
│
├── context/
│   └── ThemeContext.tsx        # Global theme state + CSS variable injection
│
├── hooks/
│   ├── useCalendarState.ts     # Month nav, date selection, flip animation, jumpToDate
│   └── useNotesState.ts        # localStorage note CRUD
│
└── lib/
    ├── themes.ts               # Static theme definitions
    └── dateUtils.ts            # Calendar grid generation + 50+ holiday mapping
```

---

*Enjoy exploring the calendar!*
