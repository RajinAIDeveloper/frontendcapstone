# Little Lemon Booking App (React)

This project is a React web app for the Little Lemon restaurant that includes a functional table booking form with validation, accessible UI, responsive layout, unit tests, and setup instructions for peer review.

## Features (rubric coverage)

- **UX/UI + responsiveness:** semantic layout (`header/nav/main/footer`), responsive CSS grid/flex layout.
- **Accessibility:** proper labels, error messages using `aria-live`, `aria-invalid`, and `aria-describedby`, plus skip link.
- **Booking form + validation:** date/time/guests/occasion validation, disabled submit until valid, meaningful error messages, edge case handling (no times / submission failure).
- **Unit tests:** booking reducer + booking form behavior tests (Vitest + React Testing Library).
- **Maintainable structure:** components/pages separated, shared validation/reducer modules, small focused functions with light comments.
- **Git:** instructions included; initialize + commit steps below.

## Prerequisites

- Node.js 18+ (recommended)
- npm (comes with Node)

## Install & run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

## Run tests

```bash
npm test
```

## Build

```bash
npm run build
npm run preview
```

## Git repository (required for submission)

If you haven’t already:

```bash
git init
git add .
git commit -m "Initial Little Lemon booking app"
```

## Project structure

- `src/api/api.js`: mocked API for available times + submission.
- `src/booking/bookingReducer.js`: `initializeTimes` + reducer for available times.
- `src/booking/BookingForm.jsx`: accessible booking form + validation.
- `src/pages/*`: Home, Booking, Confirmation, NotFound.
- `src/test/*`: test setup and unit tests.

