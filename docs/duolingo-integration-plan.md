# Duolingo-Style Integration Plan

## Source Check

- Reference repo: [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone)
- License: MIT
- Verified from:
  - `LICENSE`
  - `package.json`
- Copyright notice in source repo:
  - `Copyright (c) 2024 Sanidhya Kumar Verma`

## Current App Structure

This app is intentionally lightweight and beginner-friendly.

- Frontend shell:
  - `public/index.html`
  - `public/styles.css`
  - `public/app.js`
- Local/static backend:
  - `src/server.js`
- Data and progression logic:
  - `src/data/*.js`
  - `src/services/*.js`
- Static GitHub Pages mirrors:
  - repo-root `index.html`, `app.js`, `styles.css`, `bootstrap.json`, `404.html`

This is not a Next.js app and should stay that way unless there is a strong reason to change it.

## Duolingo Clone Structure

The source repo is a much heavier product stack:

- Next.js app router
- React + TypeScript
- Tailwind and Radix UI
- Clerk auth
- Drizzle ORM
- PostgreSQL/Neon
- Stripe/shop flows
- Zustand and server actions

Those pieces are useful as design references, but they are not a clean fit for this ESL app right now.

## Best-Fit Features

### 1. Gamified progress rail

- Source files:
  - `components/user-progress.tsx`
  - `app/lesson/header.tsx`
- What it does:
  - Gives fast visual feedback on points, progress, and current status.
- Why it helps:
  - It makes the Learn screen feel more like a real app without changing data flow.
- Files to change:
  - `public/index.html`
  - `public/styles.css`
  - `public/app.js`
- Risk:
  - Low

### 2. Lesson path node emphasis

- Source files:
  - `app/(main)/learn/lesson-button.tsx`
  - `app/(main)/learn/unit.tsx`
- What it does:
  - Uses staggered nodes, a visible `Start` state, and progress emphasis on the current path item.
- Why it helps:
  - This matches the level-by-level ESL flow already in the app.
- Files to change:
  - `public/styles.css`
  - `public/app.js`
- Risk:
  - Low to Medium

### 3. Quest cards

- Source file:
  - `components/quests.tsx`
- What it does:
  - Breaks progress into smaller visible goals.
- Why it helps:
  - It supports the profile -> placement -> Level 1 flow clearly.
- Files to change:
  - `public/app.js`
  - `public/styles.css`
- Risk:
  - Low
- Notes:
  - Already adapted in the current app. No new dependency needed.

### 4. Quiz footer state pattern

- Source files:
  - `app/lesson/quiz.tsx`
  - `app/lesson/footer.tsx`
- What it does:
  - Uses `Check`, `Next`, and `Retry` states in a focused lesson flow.
- Why it helps:
  - It makes question screens feel app-native instead of form-like.
- Files to change:
  - `public/app.js`
  - `public/styles.css`
- Risk:
  - Medium
- Notes:
  - Partially adapted already in the placement quiz.

## Poor-Fit Features Right Now

These are not recommended for the current project structure:

- Clerk authentication
- Drizzle ORM
- PostgreSQL or Neon
- Stripe/shop logic
- Admin dashboard
- Full Next.js route migration
- Subscription-based hearts logic

They add complexity without solving the immediate UI/learning-flow problem.

## Safe Integration Order

### Phase 1: Lowest risk

1. Add a Duolingo-style Learn rail for route, XP, and path status
2. Strengthen the current level and step nodes with clearer `Start` emphasis
3. Keep existing placement, localStorage, and unlock logic untouched

### Phase 2: Medium risk

1. Refine the placement quiz into a more lesson-like full-screen flow
2. Tighten navigation and desktop support around the Learn and Progress screens

### Phase 3: Higher risk

1. Add optional streak tracking backed by real saved activity dates
2. Consider a gentle hearts/lives system only if it still fits the supportive ESL tone

## Implemented In This Pass

This pass adapts the lowest-risk feature set:

- a Duolingo-style Learn rail with route, XP, progress, and open-path cards
- stronger current-node emphasis in the level and mini-step path
- a more banner-like selected level card inspired by unit presentation in the source repo

No new framework, auth, database, or package dependency was added.
