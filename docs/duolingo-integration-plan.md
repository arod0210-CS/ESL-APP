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

This project is a lightweight vanilla app with a local Node server.

- Frontend shell:
  - `public/index.html`
  - `public/styles.css`
  - `public/app.js`
- Backend/API:
  - `src/server.js`
- Data and app logic:
  - `src/data/*.js`
  - `src/services/*.js`

This is a much simpler stack than the Duolingo clone. That is a good thing for this project because it keeps the app beginner-friendly and easier to run in VS Code.

## Useful Source Features

### 1. Lesson path nodes

- Source files:
  - `app/(main)/learn/lesson-button.tsx`
  - `app/(main)/learn/unit.tsx`
- What it does:
  - Builds a staggered lesson roadmap with clear current, completed, and locked states.
- Why it helps:
  - This is the strongest fit for our level-based ESL path.
- Fit:
  - High
- Risk:
  - Medium
- Notes:
  - We already adapted this idea in our current roadmap and mini-path.

### 2. Quiz footer state machine

- Source files:
  - `app/lesson/quiz.tsx`
  - `app/lesson/footer.tsx`
  - `app/lesson/header.tsx`
- What it does:
  - Uses a focused lesson screen with `Check`, `Next`, and `Retry` states.
- Why it helps:
  - It makes quizzes feel like an app flow instead of a regular form.
- Fit:
  - High
- Risk:
  - Medium
- Notes:
  - We already use the main button-state idea in placement.

### 3. Progress strip

- Source file:
  - `components/user-progress.tsx`
- What it does:
  - Shows quick-glance learning stats at the top of the experience.
- Why it helps:
  - Our app currently needs a more game-like status area without adding complexity.
- Fit:
  - High
- Risk:
  - Low
- Recommended files to change:
  - `public/index.html`
  - `public/styles.css`
  - `public/app.js`

### 4. Quest cards

- Source file:
  - `components/quests.tsx`
- What it does:
  - Turns progress into small, visible goals with progress bars.
- Why it helps:
  - This is a clean way to guide users through profile, placement, and Level 1.
- Fit:
  - High
- Risk:
  - Low
- Recommended files to change:
  - `public/index.html`
  - `public/styles.css`
  - `public/app.js`

### 5. Sidebar or drawer navigation

- Source files:
  - `components/sidebar.tsx`
  - `components/sidebar-item.tsx`
  - `components/mobile-sidebar.tsx`
- What it does:
  - Adds clear section navigation on desktop and mobile.
- Why it helps:
  - We may want a cleaner mobile nav later, but our bottom tab bar already covers the basics.
- Fit:
  - Medium
- Risk:
  - Medium
- Notes:
  - Worth revisiting only after the core lesson and quiz flow feels stable.

### 6. Hearts or lives system

- Source files:
  - `components/user-progress.tsx`
  - `app/lesson/quiz.tsx`
  - `app/lesson/header.tsx`
- What it does:
  - Reduces lives on wrong answers and ties them to practice or subscription logic.
- Why it helps:
  - It can increase tension and replay value.
- Fit:
  - Medium
- Risk:
  - High
- Notes:
  - Not recommended right now. It adds rule complexity and could clash with a supportive ESL learning experience.

## What Does Not Fit Right Now

These parts of the source repo are not a good match for this app yet:

- Clerk authentication
- Drizzle ORM and database schema
- PostgreSQL or Neon
- Stripe or shop logic
- Admin dashboard
- Full Next.js route migration

These would create a much heavier setup and break the current beginner-friendly project goal.

## Safe Implementation Order

### First: Low risk

1. Add a progress strip inspired by `user-progress.tsx`
2. Add a quest panel inspired by `quests.tsx`

### Second: Medium risk

3. Refine the current level path spacing and badges
4. Move level lessons into a more focused screen-like view

### Third: Higher risk

5. Add optional lives or streak rules
6. Add a slide-out mobile menu

## Branch Note

The project folder is not currently a Git repository, so the requested branch
`feature-duolingo-style-integration` cannot be created until Git is initialized
for this workspace.
