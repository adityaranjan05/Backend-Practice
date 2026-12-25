# Backend Practice — Library App

A full-stack practice project featuring an **Express.js** backend API and a **React + Vite** frontend that displays a list of books and lets users filter for available titles.

## Tech Stack

- **Backend:** Node.js, Express 5, dotenv, nodemon (`cors` and `mongoose` installed)
- **Frontend:** React 19, Vite, Axios

## Project Structure

```text
Backend-Practice-main/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Environment variables (`backend/.env.example`):

| Variable       | Description                          | Default             |
| -------------- | ------------------------------------ | ------------------- |
| `PORT`         | Port the Express server listens on   | `3000` (example: `10000`) |
| `LIBRARY_NAME` | Name returned in the welcome message | `Community Library` |

> **Note:** The Vite dev server proxies `/api` requests to `http://localhost:10000` (configured in `frontend/vite.config.js`), so keep `PORT=10000` in `backend/.env` when running the frontend in development.

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## API Endpoints

| Method | Endpoint               | Description                                |
| ------ | ---------------------- | ------------------------------------------ |
| `GET`  | `/`                    | Returns a welcome JSON message             |
| `GET`  | `/about`               | Returns a plain-text server description    |
| `GET`  | `/api/books`           | Returns all books in the in-memory dataset |
| `GET`  | `/api/books/available` | Returns only books with `available: true`  |

### Example Response (`GET /api/books`)

```json
[
  { "id": 1, "title": "Harry Potter", "available": false },
  { "id": 2, "title": "Avengers", "available": true }
]
```

## Available Scripts

### Backend (`backend/`)
- `npm start` / `npm run dev` — Starts the server with `nodemon server.js`

### Frontend (`frontend/`)
- `npm run dev` — Starts the Vite development server
- `npm run build` — Builds the production bundle
- `npm run lint` — Runs ESLint
- `npm run preview` — Previews the production build locally
