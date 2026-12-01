# TravelBharat

**Discover India. Travel Freely. Get Help Anywhere.**

TravelBharat is a full-stack Indian tourism and roadside-assistance marketplace. Visitors can explore destinations; registered travelers can plan trips and request help; mechanics can manage service requests; administrators can manage listings and operations.

## Project status

Phases 1 and 2 provide the React/Vite experience and a source-linked catalog for all 28 states, 8 Union Territories, and 108 destinations. Phase 3 adds a modular Express/Mongoose foundation, tourism read APIs, schemas for future modules, and an explicit seed command. The Atlas connection is implemented but has not been verified because no `MONGODB_URI` is configured in this workspace. The frontend continues to use its bundled catalog and remains usable without MongoDB. Authentication flows, trips, mechanics, bookings, reviews, notifications, and dashboards are not implemented yet. See [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) and [ARCHITECTURE.md](ARCHITECTURE.md).

## Planned stack

- **Web:** React, Vite, JavaScript, Tailwind CSS 4, React Router, Framer Motion, Lucide React, Axios. React Hook Form, Zod, and Recharts are reserved for later phases.
- **API:** Node.js, Express 5, Mongoose, MongoDB, Zod, Helmet, express-rate-limit, Morgan. JWT authentication, bcrypt password hashing, Multer and Cloudinary are reserved for later phases.
- **Maps:** Leaflet, OpenStreetMap tiles and attribution, browser geolocation with user consent.
- **Quality:** Vitest for frontend/unit tests, Supertest for API tests, Postman collection for manual API exploration.

The npm lockfile records exact installed versions. Secrets belong in environment variables and must never be committed.

## Planned repository layout

```text
TravelBharat/
├── apps/
│   ├── web/                 # React + Vite client
│   └── api/                 # Express API
├── packages/
│   └── shared/              # Shared schemas/constants only if useful
├── docs/                    # Optional product and API notes
├── AGENTS.md
├── ARCHITECTURE.md
├── PROJECT_PROGRESS.md
└── README.md
```

The web and API workspaces are independently runnable. Empty future-phase folders are not created until needed.

Regional tourism content is centralized in `apps/web/src/data/tourismCatalog.js`; official regional imagery is in `apps/web/src/data/tourismAssets.js`, and destination imagery in `apps/web/src/data/destinationAssets.js`. `destinationPreview.js` remains a compatibility export. The API seed mapper reads this source catalog; after explicit seeding, public tourism reads come from MongoDB. Until then, the frontend keeps using its bundled catalog. Review destination-level facts, current travel conditions, and image usage rights before production. Roadside assistance and trip planning remain clearly labelled as upcoming; no live mechanics or bookings are claimed.

## Development

### Requirements

- Node.js 20.19+ (or 22.12+) and npm.

### Install and run both apps

```powershell
npm install
npm run dev
```

The frontend is at <http://localhost:5173> and the API is at <http://localhost:5000>. The landing-page footer checks the API through the Vite `/api` development proxy.

### Run one app

```powershell
npm run dev:web
npm run dev:api
```

Run those in separate terminals when starting the apps individually. `npm run dev` starts both together.

### Environment

Copy `apps/api/.env.example` to `apps/api/.env`, then replace the `MONGODB_URI` placeholders with the connection string from MongoDB Atlas. Add the development machine's IP to the Atlas network access list and use a database user with access only to the TravelBharat database. `MONGODB_URI` is required in production; in local development it may be empty, in which case health works and tourism API reads return `503 DATABASE_UNAVAILABLE`. `WEB_ORIGIN` accepts a comma-separated allowlist. Copy `apps/web/.env.example` to `apps/web/.env` only if a separate API base URL is needed; leaving `VITE_API_BASE_URL` blank uses the local proxy. `.env` files are ignored by Git.

### Checks

```powershell
npm run lint
npm test
npm run build
# runs lint, backend tests, and build
npm run check
```

API liveness: <http://localhost:5000/api/v1/health> (also via the Vite proxy at <http://localhost:5173/api/v1/health>). Database readiness: `/api/v1/health/ready`.

### Tourism API and seed

- `GET /api/v1/states?page=1&limit=12&q=kerala&type=state`
- `GET /api/v1/states/:slug`
- `GET /api/v1/destinations?page=1&limit=12&state=kerala&category=Nature&q=backwater`
- `GET /api/v1/destinations/:slug`

Only records with `isPublished: true` are returned. List routes use bounded pagination and validated filters. Other future API prefixes are mounted but explicitly return `501 FEATURE_NOT_IMPLEMENTED` until their phase is approved.

Seed the existing catalog only when you choose to write it to the configured database:

```powershell
npm run seed:tourism --workspace @travelbharat/api
```

This command is never run during server startup. It upserts by stable slugs using `$setOnInsert`: missing records are inserted and existing records are preserved. It does not delete records. Destination `stateId` references are resolved from the inserted/existing State documents. The current catalog does not have destination-specific activity or travel-tip fields, so those seed arrays remain empty rather than copying regional notes onto every destination. The seed has been validated locally against the Mongoose schemas, but has not been run against Atlas in this workspace.

Production disables automatic index creation on connect. After configuring Atlas, build the declared non-destructive indexes explicitly with:

```powershell
npm run db:indexes --workspace @travelbharat/api
```

This uses `createIndexes()` and does not drop or synchronize existing indexes. Resolve any duplicate data reported by MongoDB before retrying unique index creation.

## Product principles

- Responsive, accessible travel-tech experience with deep navy, warm ivory, saffron, emerald, and neutral tones.
- Reusable motion variants; honor `prefers-reduced-motion`.
- Real API and persistent database behavior for marketplace features; no fake production data or dead-end controls.
- Validate inputs on both client and server; enforce authorization on the server.
- No AI APIs or AI features in TravelBharat.
