# TransportPro Web

The web front end for **TransportPro**, a transport and logistics management system. It is the admin console for transport companies. They use it to manage their company profile, staff, roles and permissions, and master data (locations, vehicles, drivers, accounts, bills, LRs and vouchers). It is a React single-page app that talks to a REST backend.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-3-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)

---

## Overview

Running a transport business involves a lot of paperwork: lorry receipts (LRs), bills, vouchers, driver and vehicle records, and ledger accounts across several branches. TransportPro Web is the dashboard layer for that system. The current build covers authentication and the dashboard shell. The backend API already defines the full set of master modules (listed below) that the UI is being built out to cover.

## Features

**Implemented in the UI**
- **Sign up and log in** with validation, show/hide password, loading and error states, and terms acceptance
- Token-based session: the JWT returned by the API is stored in `localStorage`
- **Dashboard layout** with a collapsible sidebar, header and nested routes
- **Dashboard home** with KPI cards (lorries, active trips, pending LRs)
- **Pages scaffolded**: Create Company, Create Employee, Role and Permission, Master

**Backend modules the UI integrates with** (see the bundled Postman collection)

| Domain | Operations |
|--------|-----------|
| Users | register, login, profile, list, details, update, soft-delete, status |
| Companies | add, list, details, update, soft-delete, status |
| Accounts | groups, types and accounts, each with full CRUD |
| Masters | locations, countries, states, financial years |
| Fleet | vehicles, vehicle types, groups, RTO records, drivers |
| Operations | cargo, LR (lorry receipts), bills, vouchers |

All list endpoints share one convention: `page_limit`, `page_no`, `order_key`, `order_value`, `search`, `start_date`, `end_date`, `company_id`, `status`. Deletes are **soft deletes** (`PATCH /softdelete`), and activation is toggled via `PATCH /updatestatus`.

## Tech stack

- **React 19** with function components and hooks
- **Vite** for the dev server and build
- **React Router 6** for nested dashboard routing
- **Tailwind CSS 3** plus a custom `Dashboard.css` theme
- **Bootstrap Icons** for iconography
- **ESLint 9** with the React Hooks and Refresh plugins

## Project structure

```
Transport-Web/
├── index.html
├── vite.config.js · tailwind.config.js · postcss.config.js · eslint.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx                 # Route table
│   ├── components/
│   │   ├── DashboardLayout.jsx # Sidebar + header + <Outlet/>
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   ├── pages/
│   │   ├── Login.jsx · Signup.jsx
│   │   ├── DashboardHome.jsx
│   │   ├── CreateCompany.jsx · EmployeeCreate.jsx
│   │   ├── RolePermission.jsx · Master.jsx
│   └── styles/Dashboard.css
├── transporterNew.postman_collection.json   # Full backend API
└── transporterURL.postman_environment.json  # Postman environment
```

### Routes

| Path | Page |
|------|------|
| `/login`, `/signup` | Auth |
| `/dashboard` | Dashboard home |
| `/dashboard/company/create` | Create company |
| `/dashboard/employee/create` | Create employee |
| `/dashboard/roles` | Role and permission |
| `/dashboard/master` | Master data |
| `/` | Redirects to `/dashboard` |

## Getting started

### Prerequisites
- Node.js 18+
- A running TransportPro API (see the Postman collection for the contract)

### Install and run

```bash
git clone https://github.com/Aadarsh-2912/Transport-Web.git
cd Transport-Web
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_URL=https://your-api-host/api
```

Then:

```bash
npm run dev        # start dev server (Vite)
npm run build      # production build to dist/
npm run preview    # serve the production build locally
npm run lint       # run ESLint
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the backend, including the `/api` prefix. Endpoints are called as `${VITE_API_URL}/users/login` and so on. |

## Auth flow

1. `POST {VITE_API_URL}/users/login` with `email`, `password`, `loginType: "website"` and client metadata.
2. On `errorStatus === false`, the token in `data.data` is saved to `localStorage.token`.
3. `POST {VITE_API_URL}/users/registerUser` handles registration (first and last name, email, mobile, address, password).

## API collection

Import `transporterNew.postman_collection.json` and `transporterURL.postman_environment.json` into Postman and set `transporterURL` to your backend URL to explore every endpoint.

## Roadmap

- [ ] Route guard: redirect unauthenticated users away from `/dashboard/*`
- [ ] Build out Master data screens (locations, vehicles, drivers, accounts)
- [ ] LR, bill and voucher creation with printable output
- [ ] Wire the dashboard KPI cards to live data (they currently show sample numbers)
- [ ] Real role and permission editor
- [ ] Remove the committed `.env` and keep it local (`VITE_API_URL` is not secret, but the habit matters), and add `.env.example`
- [ ] Capture the real client IP and browser info on login instead of the placeholder values

## License

Private project. All rights reserved.
