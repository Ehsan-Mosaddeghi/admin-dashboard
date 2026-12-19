# Admin Dashboard

A responsive admin dashboard for an online store, built with React. It lets store managers manage products, orders and customers from one clean interface.

> 🚧 **Project status: work in progress.** This project is not finished yet. Features are being added, and some parts of the UI and code may change.

---

## Table of Contents

- [Overview](#overview)
- [Project Status](#project-status)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Author](#author)

---

## Overview

This dashboard is the back-office side of an online store. The goal is a clean, reusable and well-structured React codebase that demonstrates:

- Thinking in components and breaking the UI into small, reusable parts
- Global state management
- Multi-page navigation with protected routes
- API communication with loading and error states
- Responsive design

## Project Status

| Area                                       | Status         |
| ------------------------------------------ | -------------- |
| Project setup and structure                | ✅ Done        |
| Sidebar and page layouts                   | ✅ Done        |
| Reusable Table component                   | ✅ Done        |
| Routing (dynamic, nested, protected)       | 🔨 In progress |
| Zustand stores                             | 🔨 In progress |
| Forms and validation                       | ⏳ Planned     |
| API integration (loading and error states) | ⏳ Planned     |
| Responsive polish                          | ⏳ Planned     |

## Tech Stack

**Core**

- [React](https://react.dev/): UI library (components, JSX, props, state, events)
- [React Hooks](https://react.dev/reference/react/hooks): `useState`, `useEffect` and custom hooks
- [React Router](https://reactrouter.com/): routing, nested routes, dynamic routes and protected routes
- [Zustand](https://github.com/pmndrs/zustand): global state management
- [Sass (SCSS)](https://sass-lang.com/): styling

**Practices**

- Responsive design
- Reusable components (Sidebar, Layouts, Table)
- Form handling
- API communication with loading and error handling
- Clean, scalable project structure
- Git workflow (feature branches and meaningful commits)

## Features

Implemented:

- Sidebar navigation
- Shared application layouts

Planned:

- Reusable data table (sorting, pagination)
- Product management (list, create, edit, delete)
- Order management
- Customer management
- Authentication with protected routes
- Dashboard overview with key store stats
- Fully responsive layout for desktop, tablet and mobile

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm, yarn or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Ehsan-Mosaddeghi/admin-dashboard.git

# Go into the project folder
cd admin-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

> Replace `<repo-name>` with your repository name. If your project uses a different start script (for example `npm start`), update the last command.

## Project Structure

```
src/
├── components/   # Reusable UI components (Sidebar, Table, ...)
├── layouts/      # Page layouts
├── pages/        # Route-level pages
├── hooks/        # Custom hooks
├── store/        # Zustand stores
├── services/     # API communication
├── styles/       # Sass files
└── App.jsx
```

> Adjust this tree to match your actual folders.

## Roadmap

- [x] Project setup
- [x] Sidebar and layouts
- [x] Reusable Table component
- [ ] Routing with protected routes
- [ ] Zustand stores for global state
- [ ] Forms and validation
- [ ] API integration with loading and error states
- [ ] Responsive design polish
- [ ] Deployment

## Author

**Ehsan Mosaddeghi**
Frontend Developer

- GitHub: [Ehsan-Mosaddeghi](https://github.com/Ehsan-Mosaddeghi)
- LinkedIn: [ehsan-mosaddeghi](https://linkedin.com/in/ehsan-mosaddeghi)
- Email: ehsan.frontdev@gmail.com
