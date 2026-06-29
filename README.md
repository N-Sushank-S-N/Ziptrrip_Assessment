# Ziptrrip Todo Application

## Overview

This project is a full-stack Todo Application developed as part of the Ziptrrip Developer Assessment.

The application consists of:

* React Frontend (Vite)
* Node.js + Express Backend
* JSON File Storage
* RESTful CRUD APIs

---

## Tech Stack

### Frontend

* React
* Vite
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* CORS

### Storage

* JSON File

---

## Project Structure

```
backend/
frontend/
answers/
README.md
FEATURES.md
API.md
```

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

Runs on

```
http://localhost:5000
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on

```
http://localhost:5173
```

---

## Application Workflow

1. User opens the Todo List page.
2. User can create a new todo.
3. Todos are stored through Express APIs.
4. Data is saved in `todos.json`.
5. User can update, delete and view todo details.
6. Todo details are displayed using a query parameter (`/todo?id=<id>`).

---

## Documentation

* FEATURES.md
* API.md

---

## Author

N Sushank S N
