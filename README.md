# Explore Calendar Scheduler

> 🧪 **Exploratory project** — a work-in-progress sandbox for testing and comparing calendar, timeline, and scheduler UI libraries. Not production-ready, not an integration.

A React playground for experimenting with multiple calendar UI libraries using mock data modeled after Jira-like issues and tasks.

Built with [Create React App](https://github.com/facebook/create-react-app) (`react-scripts@4`).

## Purpose

This project serves as a **proof-of-concept / playground** to evaluate different React-based calendar and scheduling libraries. It uses hardcoded mock data (modeled after Jira issues) to test features like:

- Drag-and-drop event scheduling
- Timeline/resource views
- Custom date headers and intervals
- Event resizing and repositioning
- Multi-resource scheduling

## Libraries in Use

| Library | Component | Features Tested |
|---|---|---|
| [`react-big-calendar`](https://github.com/jquense/react-big-calendar) | `AppBigCalendar.js` | Day/week/month views, drag-and-drop, custom month view |
| [`react-calendar-timeline`](https://github.com/namespace-ee/react-calendar-timeline) | `AppCalendarTimeline.js`, `App4.js` | Resource groups, timeline headers, item move/resize, custom item rendering |
| [`react-big-scheduler`](https://github.com/StephenChou1017/react-big-scheduler) | `App3.js` | Multi-resource scheduling, recurring events, resource hierarchy |

## Getting Started

### Prerequisites

- **Node.js** v25.x (or v18+)
- **Yarn** v1.x

### Install

```bash
yarn install
```

This runs the `postinstall` script which patches a compatibility issue with `postcss` (see [Compatibility Notes](#compatibility-notes) below).

### Run

```bash
yarn start
```

Opens the app at [http://localhost:3000](http://localhost:3000).

### Other Scripts

| Command | Description |
|---|---|
| `yarn test` | Launches the test runner in watch mode |
| `yarn build` | Builds for production into the `build/` folder |

## Switching Views

Edit `src/index.js` to toggle between calendar implementations:

```js
// import App from "./AppBigCalendar";       // react-big-calendar (day/week/month)
import App from "./AppCalendarTimeline";    // react-calendar-timeline (resource timeline)
// import App from "./App3";                 // react-big-scheduler (multi-resource)
// import App from "./App4";                 // react-calendar-timeline (alternative)
```

## Project Structure

```
src/
├── index.js                 # Entry point — swap App imports here
├── AppBigCalendar.js        # react-big-calendar + drag-and-drop
├── AppCalendarTimeline.js   # react-calendar-timeline (primary view)
├── App3.js                  # react-big-scheduler
├── App4.js                  # react-calendar-timeline (alt. version)
├── MyMonth.js               # Custom month view for react-big-calendar
├── App.css / App2.css       # Stylesheets
└── index.css                # Global styles
```

## Compatibility Notes

This project was originally created with `react-scripts@4` (CRA v4), which predates Node.js v17+. Running it on modern Node.js versions requires two workarounds:

### 1. OpenSSL legacy provider

Node.js 17+ uses OpenSSL 3, which removed legacy algorithms used by webpack 4. The `start` script sets `NODE_OPTIONS=--openssl-legacy-provider` to re-enable them.

### 2. PostCSS exports

The nested `postcss@8.2.6` (inside `postcss-safe-parser`) uses an `exports` field in `package.json` that is incompatible with Node.js v25's stricter module resolution. The `scripts/postinstall.js` script patches this on every install/start by adding explicit exports for the required subpaths (`./lib/tokenize`, `./lib/comment`, `./lib/parser`).

## License

MIT