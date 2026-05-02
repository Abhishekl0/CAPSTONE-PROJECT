# Learning Path Explorer

A React + Vite education project that helps learners discover and organize Open Library resources into study plans.

## Features

- React + Vite frontend
- React Router for page navigation
- Context API state management with local storage persistence
- Open Library API search integration
- Create, update, and delete study plans
- Add resources to plans and track progress
- Lazy-loaded route components
- Pagination support for search results
- Tailwind CSS styling

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

- `src/main.jsx` — root entry file
- `src/App.jsx` — route configuration
- `src/context/StudyPlanContext.jsx` — app state and persistence
- `src/pages` — home, search, resource detail, and plan pages
- `src/components` — shared UI components

## Deployment

Deploy the production build to Vercel or Netlify using the built output from `dist`.
