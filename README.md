# Workout Tracker PWA

A mobile-first Progressive Web App for tracking daily workouts with automatic scheduling, progress charts, and phase tracking.

## Features

- Daily workout generation based on weekly schedule
- Exercise checklist with completion tracking
- Progress input and history
- Visual progress charts (push-ups, squats)
- Streak tracking
- 12-month program with 4 phases
- Smart reminders (7 PM)
- Dark mode UI
- Offline support with localStorage fallback

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase (optional):
   - Copy `.env.local.example` to `.env.local`
   - Add your Firebase credentials
   - App works with localStorage if Firebase is not configured

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## PWA Installation

The app can be installed on mobile devices:
- iOS: Open in Safari, tap Share → Add to Home Screen
- Android: Open in Chrome, tap menu → Install App

## Weekly Schedule

- Monday, Wednesday, Friday: Full Body (push-ups, squats, planks)
- Saturday: Light Cardio
- Other days: Rest

## Tech Stack

- Next.js 14 (React)
- TypeScript
- Tailwind CSS
- Firebase Firestore
- Recharts for progress visualization
- date-fns for date handling
