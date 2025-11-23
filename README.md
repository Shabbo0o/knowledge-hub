# Knowledge Hub – Strapi 5 + TanStack Start

A simple **Knowledge Base** app where:

- **Strapi 5** is used as the CMS (backend)
- **TanStack Start (React + Vite)** renders the frontend
- **All data is fetched via Route loaders** (no client-side `fetch` in components)

This project implements the required routes:

- `/articles` – list of all articles (title + category)
- `/articles/$slug` – one page per article
- Rich text from Strapi is rendered in React using `@strapi/blocks-react-renderer`

---

## Screenshots

### Articles page (frontend)

![Articles page](public/assets/Articles.png)

### Articles in Strapi (backend)

![Articles in Strapi](public/assets/Articles%20in%20Strapi.png)

---

## 1. Tech Stack

**Backend (CMS)**

- Strapi 5
- SQLite (default)

**Frontend**

- React (TanStack Start / Vite)
- TypeScript
- TailwindCSS (for basic styling)
- `@strapi/blocks-react-renderer` for rich text

---

## 2. Strapi Setup (Backend)

The Strapi project lives in the `backend/` folder.

### 2.1. Content Types

#### Category

Collection Type: **Category**

Fields:

- `name` – Text
- `slug` – UID (target: `name`)

#### Article

Collection Type: **Article**

Fields:

- `title` – Text
- `slug` – UID (target: `title`)
- `content` – Rich Text (Blocks)
- `category` – Relation → **many Articles** to **one Category**
- `publishedAt` – filled automatically when an article is published

### 2.2. Sample Content

For testing, a few categories and articles were created, e.g.:

- Categories:
  - Frontend
  - Backend
  - Tools

- Articles:
  - F Article 1 (category: Frontend)
  - F Article 2 (category: Frontend)
  - B Article 1 (category: Backend)
  - T Article 3 (category: Tools)

All entries are **Published**.

### 2.3. Public API Permissions

To allow the frontend (public user) to read data:

1. Go to **Settings → Users & Permissions Plugin → Roles → Public**
2. Under **Article**, enable:
   - `find`
   - `findOne`
3. Under **Category**, enable:
   - `find`
   - `findOne`
4. Save.

### 2.4. Running Strapi

From the `backend` folder:

```bash
  cd backend
  npm install        # first time only
  npm run develop
```

Strapi runs on:

- API & Admin: `http://localhost:1337`

## 3. Frontend: TanStack Start App

The frontend lives in the root `knowledge-hub/` project (this repo).

### 3.1. Environment Variable

Create a `.env` file in the root of the frontend project:

```
  VITE_STRAPI_URL=http://localhost:1337
```

This value is used by src/lib/strapi.ts to build API URLs.

### 3.3. Installing Dependencies

From the frontend root:

```
  cd knowledge-hub
  npm install
  npm install @strapi/blocks-react-renderer
```

### 3.4. Running the Frontend

```
npm run dev
```

The frontend runs on:

- `http://localhost:3000`

Make sure **Strapi is also running on** `http://localhost:1337`.
