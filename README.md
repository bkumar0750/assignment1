# Axiom Trade Pulse - Token Discovery Table

A pixel-perfect replica of Axiom Trade's token discovery table built with React, Redux Toolkit, and Tailwind CSS. Features real-time price updates, interactive components, and responsive design.

## 🚀 Features

### Core Features
- **Three Token Columns**: New Pairs, Final Stretch, and Migrated sections
- **Real-time Price Updates**: Mock WebSocket simulation with smooth color transitions every 2 seconds
- **Interactive Components**: Tooltips, popovers, dropdowns, and modal interactions
- **Sorting & Filtering**: Sort by Market Cap, Volume, Age, or Holders
- **Responsive Design**: Fully responsive from 320px to 4K displays
- **Performance Optimized**: Memoized components, efficient re-renders, smooth 60fps animations

### UI Components
- **Token Cards**: Complete with token image, name, ticker, metrics, and buy button
- **Header Navigation**: Full navigation with search, SOL selector, and deposit button
- **Bottom Stats Bar**: Real-time market statistics and connection status
- **Skeleton Loading**: Shimmer loading states for better UX
- **Color-coded Metrics**: Red for negative, green for positive percentage changes
- **Trust Score Indicator**: Visual progress bar for token trust scores

## 🏗️ Tech Stack
- **Frontend**: React 19 + Redux Toolkit
- **Styling**: Tailwind CSS + Radix UI (shadcn/ui)
- **Icons**: Lucide React
- **Backend**: FastAPI + MongoDB (ready for integration)

## 🎨 Design Match
- Dark theme (#0a0a0f) matching Axiom Trade exactly
- Inter font family for modern typography
- Smooth transitions and micro-interactions
- Pixel-perfect spacing and alignment

## 🚀 Quick Start

```bash
# Frontend
cd /app/frontend
yarn install
yarn start

# Backend
cd /app/backend
pip install -r requirements.txt
uvicorn server:app --reload
```

Visit: http://localhost:3000

## 📊 Features Implemented

✅ All token columns (New Pairs, Final Stretch, Migrated)
✅ Variety of interactions: popover, tooltip, modal, sorting
✅ Different interaction patterns: hover effects, click actions
✅ Real-time price updates with smooth color transitions
✅ Loading states: skeleton, shimmer, progressive loading
✅ Responsive layout (320px to 4K)
✅ Performance optimizations (memoization, efficient re-renders)
✅ Atomic architecture (reusable components, DRY principles)

## 🎯 Project Structure

```
/app
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/               # Radix UI components
│   │   │   ├── Header.jsx        # Navigation header
│   │   │   ├── TokenCard.jsx     # Token card component
│   │   │   ├── TokenColumn.jsx   # Column with sorting
│   │   │   └── SkeletonCard.jsx  # Loading skeleton
│   │   ├── pages/
│   │   │   └── PulsePage.jsx     # Main pulse page
│   │   ├── store/
│   │   │   ├── store.js          # Redux store
│   │   │   └── tokenSlice.js     # Token state
│   │   └── mockData.js           # Mock data generator
│   └── package.json
└── backend/
    ├── server.py
    └── requirements.txt
```

## 📱 Responsive Design

- **Mobile** (320-767px): Single column with horizontal scroll
- **Tablet** (768-1023px): Three columns with optimized spacing
- **Desktop** (1024px+): Full three-column layout

## 🎨 Color Palette

- Background: `#0a0a0f` (Deep black)
- Card: `#0f1012` (Dark gray)
- Primary: `#3b82f6` (Blue)
- Success: `#10b981` (Green)
- Error: `#ef4444` (Red)

## 🔄 Mock Data

The app uses sophisticated mock data with:
- 12 unique tokens across 3 categories
- Realistic market metrics
- Simulated WebSocket price updates every 2 seconds
- Transaction counts and holder numbers

## ⚡ Performance

- React.memo for component optimization
- Redux Toolkit for efficient state management
- Custom scrollbar styling
- Smooth CSS transitions (150ms)
- No layout shifts

## 📝 Notes

**Mock Data**: All token data is currently mocked. The backend is ready for integration with real APIs.

**Real-time Updates**: Implemented via setInterval simulation. Can be replaced with actual WebSocket connections.

**Responsive**: Fully tested on mobile (375px), tablet (768px), and desktop (1920px) viewports.

---

Built with ❤️ for the Axiom Trade Frontend Challenge
