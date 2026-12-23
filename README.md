# RescueFlow – Ambulance Management System

Admin dashboard built with React, Bootstrap 5 and React Router.
Educational front-end demo with fictional JSON data (no backend).

## Features
Dashboard statistics and chart, search, filters, pagination, view/edit/delete
modals, dark mode, demo login/logout, responsive layout.

## Run
    npm install
    npm start

## Components
| Component | Purpose | Props (type) | State / hooks | Used in |
|---|---|---|---|---|
| App | Layout and routes | none | open, loggedIn, theme / useState, useEffect | index.js |
| Sidebar | Navigation | open (bool), onClose, onLogout (functions) | none | App |
| TopNavbar | Title, theme, logout | onToggle, onLogout, onThemeChange (functions), theme (string) | useLocation, useEffect | App |
| Login | Demo login screen | onLogin (function) | none | App |
| Dashboard | Statistics, chart, recent requests | none | none | route / |
| Personnel | Personnel table | none | none | route /users |
| Ambulances | Summary cards and fleet table | none | none | route /products |
| EmergencyRequests | Requests table | none | none | route /orders |
| StatCard | One statistic | label (string), value (number), color (string) | none | Dashboard, Ambulances |
| EmergencyChart | Requests per weekday | requests (array) | none | Dashboard |
| StatusBadge | Colored label | value (string) | none | DataTable, Dashboard |
| DataTable | Reusable table | data, columns, filters (arrays) | rows, query, selected, page, viewing, editing, deleting | 3 pages |
| SearchBar | Search input | value (string), onChange (function) | none | DataTable |
| Pagination | Previous / Next | page, total (numbers), onChange (function) | none | DataTable |
| DetailsModal | Record details | record (object or null), onClose (function) | none | DataTable |
| EditModal | Edit form | record, options (objects), onSave, onClose (functions) | form | DataTable |
| DeleteModal | Delete confirmation | record (object), onConfirm, onClose (functions) | none | DataTable |

## Usage example
    <StatCard label="Total Personnel" value={25} color="primary" />

## Important functions
- saveRow: replaces the edited row using map.
- deleteRow: removes a row using filter.
- count (Dashboard, Ambulances): counts ambulances by status.

## Concepts
- Props come from the parent; state belongs to the component and re-renders it.
- Children talk to parents by calling functions such as onClose.
- React Router: Routes picks the page from the URL, NavLink navigates without reload.
- Search: row values are joined, lowercased and checked with includes.
- Filtering: a row must match every selected filter (every).
- Pagination: total = ceil(rows / 8), then slice takes the current page.
- Statistics are calculated with length and filter.
- JSON files are loaded with import.
- DataTable is reused by three pages, so code is not repeated.
- Bootstrap grid (col-md-4) and d-lg-none make the layout responsive.

## Limitations
Edit and delete are temporary. Login is a demo, not real security.
