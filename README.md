# TaskFlow Web 🌐

A responsive, modern task management web application built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

## ✨ Features

- 🔐 Login & Registration with full client-side validation
- 🔄 Auto-refresh of access tokens — stay logged in seamlessly
- 📋 Task dashboard with real-time CRUD operations
- 🔍 Live search with debounce (400ms)
- 🏷️ Filter by status (Pending / In Progress / Completed)
- ↕️ Sort by date, title, priority, due date
- 📄 Pagination with smart page navigation
- ✅ One-click toggle between pending ↔ completed
- 🎨 Priority & status color-coded badges
- 📅 Due date tracking with overdue/today highlights
- 🔔 Toast notifications for every operation
- 💀 Animated loading skeletons
- 📱 Fully responsive — mobile & desktop
- 🚀 Smooth animations throughout

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- The [taskflow-api](https://github.com/YOUR_USERNAME/taskflow-api) backend running on port 4000

### 1. Clone & install
```bash
git clone https://github.com/YOUR_USERNAME/taskflow-web.git
cd taskflow-web
npm install
```

### 2. Configure environment
```bash
cp .env.local.example .env.local
```

`.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 3. Run
```bash
npm run dev       # development → http://localhost:3000
npm run build     # production build
npm start         # serve production build
```

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout + Toaster
│   ├── globals.css             # Tailwind + custom component classes
│   ├── page.tsx                # Root redirect (→ dashboard or login)
│   ├── auth/
│   │   ├── login/page.tsx      # Login page
│   │   └── register/page.tsx   # Registration page
│   └── dashboard/
│       └── page.tsx            # Main task dashboard
├── components/
│   ├── tasks/
│   │   ├── TaskCard.tsx        # Single task card (toggle/edit/delete)
│   │   ├── TaskModal.tsx       # Create / Edit modal
│   │   ├── DeleteConfirmModal.tsx
│   │   ├── EmptyState.tsx
│   │   └── PaginationBar.tsx
│   └── ui/
│       ├── DashboardHeader.tsx # Sticky header with user menu
│       ├── StatsBar.tsx        # Task count summary
│       └── TaskSkeleton.tsx    # Loading skeleton
├── lib/
│   ├── api.ts                  # Axios instance + token refresh interceptor
│   ├── auth.ts                 # Auth API calls
│   ├── tasks.ts                # Tasks API calls
│   └── utils.ts                # cn() helper
├── store/
│   └── authStore.ts            # Zustand user store (persisted)
└── types/
    └── index.ts                # Shared TypeScript types
```

---

## 🎨 Design Decisions

- **Axios interceptor** handles 401 → token refresh → request retry transparently
- **Zustand with persist** keeps user state across page refreshes
- **Debounced search** at 400ms avoids hammering the API
- **Optimistic-style UI** — list updates immediately on success, then re-syncs
- **Custom CSS classes** (`.btn-primary`, `.input`, `.card`) for consistent styling

---

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve production |
| `npm run lint` | ESLint check |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3
- **State:** Zustand 4 (with persist middleware)
- **HTTP:** Axios (with refresh interceptor)
- **Notifications:** react-hot-toast
- **Icons:** lucide-react
- **Dates:** date-fns
- **Cookies:** js-cookie

---

## 🔗 Related

- **Backend API:** [taskflow-api](https://github.com/YOUR_USERNAME/taskflow-api)
