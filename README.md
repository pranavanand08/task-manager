# Task Manager App

## Features

* **User Authentication**: Secure sign-up and sign-in pages with front-end validation. Uses React Context and `localStorage` to keep track of user sessions.
* **Task CRUD**: Ability to create tasks, view task details, update information, and delete tasks.
* **Task Stages**: Organizes tasks in three stages (Todo, In Progress, Done) with quick transition dropdown selectors.
* **Responsive Design**: Mobile-friendly board layout with cards and components designed for optimal layouts across all screen resolutions.

## Tech Stack

* React (Vite)
* React Router DOM (v6)
* Context API (for global auth state management)
* LocalStorage (for data persistence)
* CSS (Plain CSS files with global design variables)

## Assumptions

* Authentication handled on frontend only.
* Data stored in localStorage.
* Single-device persistence.

## Tradeoffs

* **No backend/database**: Data does not sync across multiple devices or browsers.
* **No JWT authentication**: Authentication checks are performed purely on the client side against local records.
* **LocalStorage used for simplicity**: Avoids complex state synchronization libraries, keeping dependencies minimal.

## Installation

```bash
npm install
```

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Hosted on Vercel. SPA routing is supported via the configured `vercel.json` rewrites.
