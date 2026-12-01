# TravelBharat Architecture and Implementation Plan

## 1. Product shape

TravelBharat serves four roles:

- **Visitor:** browse Indian states and destinations, view destination detail, and discover how roadside help works.
- **Registered traveler:** manage profile, saved places and trips, find nearby mechanics, request assistance, and track bookings.
- **Mechanic:** maintain service profile, service area, availability and vehicle/service capabilities; accept or decline requests; update job progress.
- **Administrator:** manage destination and state content, mechanic accounts/listings, users, bookings and operational summaries.

Core user journeys:

1. Browse state → explore destinations → view destination detail → save or add to a trip (authenticated).
2. Grant location access or enter a location → find nearby available mechanics → inspect a mechanic → request service → follow status updates.
3. Mechanic signs in → receives eligible request → accepts/declines → updates status through completion.
4. Administrator signs in → curates database-backed tourism content and oversees accounts and service activity.

## 2. Proposed architecture

Start as a small monorepo with separate `apps/web` and `apps/api` packages. Keep the browser client and API independently runnable and deployable. Add a shared package only if schemas or constants are genuinely shared; server validation remains authoritative.

```text
Browser (React/Vite)
  ├── React Router pages and protected layouts
  ├── Axios API client, auth/session state, React Hook Form + Zod
  ├── Leaflet map and OpenStreetMap tiles
  └── Framer Motion, with reduced-motion support
            │ HTTPS / JSON / REST (/api/v1)
            ▼
Express API
  ├── route → auth/role middleware → controller → service → Mongoose model
  ├── validation, centralized errors, structured logging and upload handling
  ├── JWT session cookie, bcrypt credentials, Cloudinary media
  └── MongoDB queries and geospatial indexes
```

Suggested API layers: routes declare endpoints; middleware handles authentication, role checks, validation and rate limits; controllers translate HTTP input/output; services hold business rules; models define persistence and indexes. Keep secrets server-side. Use a centralized error format and avoid returning internal stack traces in production.

## 3. Data model proposal

All collections use Mongoose timestamps and indexed references. Add schema-level validation and unique constraints where listed. Store media as Cloudinary public IDs/URLs, not binary image data in MongoDB. Use GeoJSON `[longitude, latitude]` order for MongoDB points.

| Collection | Main fields and relationships | Key constraints / indexes |
|---|---|---|
| `User` | `name`, normalized `email`, `phone`, `passwordHash`, `role` (`user`, `mechanic`, `admin`), `avatar`, `isActive`, optional traveler preferences | Unique email; role enum; never serialize `passwordHash` |
| `MechanicProfile` | `userId`, business name, description, services, supported vehicle types, phone/contact policy, service-area radius, `location` Point, address, availability, verification status, rating aggregates | Unique `userId`; `2dsphere` location index; service/availability indexes |
| `State` | name, slug, code, summary, hero media, region, published flag, display order | Unique slug/code; published/order index |
| `Destination` | `stateId`, name, slug, summary, description, categories, media gallery, optional coordinates/address, best-season notes, published flag, display order | Unique `(stateId, slug)`; state/published index; optional `2dsphere` point |
| `Trip` | `userId`, title, date range, ordered destination references/notes, status, optional party details | Owner/date index; validate dates and destination references |
| `SavedDestination` | `userId`, `destinationId`, creation time | Unique `(userId, destinationId)` |
| `ServiceRequest` (booking) | traveler `userId`, `mechanicId` (nullable until assigned if marketplace flow allows), service type, vehicle summary, problem description, requested time, current status, status history, `location` Point, address/landmark, quoted/completed amounts if later in scope | User/status/date and mechanic/status/date indexes; `2dsphere` request location; allowed status transitions enforced in service |
| `Review` | `userId`, `mechanicId`, `serviceRequestId`, rating, comment | Unique `serviceRequestId`; rating 1–5; only completed jobs reviewable |

### Booking status lifecycle

Proposed states: `requested → accepted → en_route → in_progress → completed`, with `declined` and `cancelled` terminal alternatives. Validate every transition in the service layer and record actor, timestamp, and optional note in status history. Define cancellation policy and whether mechanic assignment is immediate or dispatch-based during the relevant phase.

### Data and location notes

- Keep mechanic location private to authenticated service discovery/booking flows; disclose only what the user journey needs.
- Request location must be captured with consent or manual input. Never silently request geolocation.
- Avoid storing unnecessary sensitive details. Define retention and access rules before production deployment.
- Use database-backed, admin-managed tourism content. Seed only minimal, clearly identified development/demo fixtures; do not present fixtures as live production records.

## 4. REST API proposal

Prefix: `/api/v1`. JSON responses, consistent validation errors, pagination for list routes, and server-side authorization on every protected mutation.

### Authentication and account

- `POST /auth/register` — create traveler account; validate and hash password.
- `POST /auth/login` — issue secure session token cookie.
- `POST /auth/logout` — clear session cookie.
- `GET /auth/me` — current account summary.
- `PATCH /users/me` — update own profile.
- `POST /auth/mechanic-application` or admin-created mechanic — mechanic onboarding approach to decide in implementation.

### Tourism and trip planning

- `GET /states` and `GET /states/:slug` — published state discovery.
- `GET /destinations` — filters for state, category, search, and pagination.
- `GET /destinations/:stateSlug/:destinationSlug` — destination detail.
- `GET /users/me/saved-destinations`; `PUT /users/me/saved-destinations/:destinationId`; `DELETE` same path.
- `GET /trips`; `POST /trips`; `GET /trips/:id`; `PATCH /trips/:id`; `DELETE /trips/:id` — owner-scoped trip operations.

### Mechanics and service requests

- `GET /mechanics/nearby?lng=&lat=&radius=&service=` — geospatial lookup, availability filters, bounded radius and result count.
- `GET /mechanics/:id` — public listing-safe profile fields.
- `POST /service-requests` — authenticated traveler creates a request.
- `GET /service-requests` — role-scoped list (traveler's own or mechanic's assigned requests).
- `GET /service-requests/:id` — participant/admin access only.
- `PATCH /service-requests/:id/status` — mechanic, traveler cancellation, or administrator according to transition rules.
- `POST /service-requests/:id/review` — eligible traveler reviews completed request.

### Mechanic dashboard

- `GET /mechanic/me/profile`; `PATCH /mechanic/me/profile` — own profile and service availability.
- `GET /mechanic/me/summary` — dashboard counts and recent jobs.

### Administration

- `GET /admin/summary` — operational aggregates.
- `GET/POST/PATCH/DELETE /admin/states` and `/admin/destinations` — content management.
- `GET/PATCH /admin/users/:id` — account status and role-safe administration.
- `GET/PATCH /admin/mechanics/:id` — review, verification and listing control.
- `GET /admin/service-requests` — filtered oversight.

Use multipart routes for approved image uploads only where needed, with MIME/type, size, and ownership checks. Cloudinary credentials must remain on the API. Avoid broad upload endpoints.

## 5. Frontend structure and experience

Proposed web areas:

- Public shell: responsive navbar, footer, mobile navigation, route-level loading/error states.
- Discovery: home/hero, state listing and detail, destination search/cards/detail.
- Planning: saved destinations, trip list/editor/detail.
- Roadside help: location consent/manual location, map/list toggle, mechanic detail, request form and request tracking.
- Authentication: sign up, sign in, mechanic onboarding entry point.
- Role layouts: traveler dashboard, mechanic dashboard, admin dashboard with responsive sidebar.
- Shared UI: buttons, inputs, cards, badges, dialogs, skeletons, empty states, toast/inline feedback, pagination.

Use React Hook Form with Zod for form ergonomics, with server-side schemas as the source of security. Keep loading, empty, error, and success states explicit. Use semantic HTML, keyboard-operable dialogs/menus, visible focus, responsive layouts, and adequate contrast.

Animation plan: create reusable Framer Motion variants for page transitions, section reveal, staggered card entry, modal/dropdown/sidebar, and button feedback. Prefer transform/opacity; avoid animating large layout regions continuously. Disable or simplify nonessential motion when `prefers-reduced-motion` is enabled. Do not animate every element merely for decoration.

## 6. Dependencies to introduce by phase

### Web runtime

- `react`, `react-dom`, `vite`, `react-router-dom`
- `tailwindcss` and the Vite/PostCSS integration appropriate to the selected Tailwind version
- `framer-motion`, `lucide-react`, `axios`
- `react-hook-form`, `zod`, `@hookform/resolvers`
- `leaflet`, `react-leaflet`
- `recharts` when dashboard data visualizations are implemented

### API runtime

- `express`, `mongoose`, `zod`
- `bcrypt` or `bcryptjs` (choose compatibility and deployment constraints in Phase 1)
- `jsonwebtoken` (or a maintained JWT library selected in Phase 1)
- `multer`, `cloudinary`
- `cors`, `cookie-parser`, `helmet`, `express-rate-limit`, and a maintained request logger as justified by deployment topology

### Development/verification

- Web: `vitest`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`, ESLint and formatter if adopted.
- API: `supertest`, test runner (`vitest` or Node test runner), isolated test database strategy.
- Postman: checked-in collection/environment template with secrets omitted, if useful to the user.

Install exact versions in the initial scaffold phase and commit the generated lockfile. Confirm runtime compatibility and current package requirements at that time rather than pinning versions in this planning document.

## 7. Security and operational decisions

- Prefer JWT in an `HttpOnly`, `Secure` (production), appropriately `SameSite` cookie rather than browser local storage. Configure credentialed CORS for the known web origin, cookie parsing, expiry, logout, and CSRF protection/origin checks as needed. Token transport and refresh strategy are Phase 1 decisions.
- Hash passwords with bcrypt and use generic login failures. Add login/register and sensitive endpoint rate limits.
- Validate and normalize all inputs on the server; bound pagination, search, radius, and upload size. Use Mongoose query filters safely and never pass arbitrary client query objects into MongoDB.
- Authorize by role and resource ownership. Admin role assignment must not be available through public registration or self-profile updates.
- Configure HTTPS in deployment, security headers, explicit CORS origins, environment validation at startup, and sanitized logs.
- Keep secrets out of source control. Provide `.env.example` placeholders only; use separate development/test/production credentials.
- Use Cloudinary signed/server-mediated uploads with constrained formats and sizes.
- Define backup, retention, privacy, and consent practices before production launch.

## 8. Milestones and acceptance criteria

Each future phase is activated by the user's phase prompt. Do not start later milestones automatically.

| Milestone | Scope | Completion evidence |
|---|---|---|
| 0. Planning (current) | Inspect workspace; document architecture, data/API proposals, dependency plan and working rules | Planning docs checked in; no application modules created |
| 1. Foundation | **Complete:** JavaScript + npm workspaces; scaffold web/API; env examples; health route; design tokens, responsive landing shell, API client and animation foundation | Both apps install and start; health endpoint responds directly and through Vite proxy; responsive shell renders; lint/build pass; commands documented |
| 2. Public discovery | **Complete:** home, Explore, state/UT pages, destination detail routes, and source-linked editorial tourism catalog | All 36 region routes and 108 destination routes render; search/filter and responsive checks pass |
| 3. Backend architecture and database foundation | **Implemented:** Express/Mongoose architecture, all core schemas, MongoDB connection lifecycle, read-only tourism API, explicit safe seed command | Lint/build and unit/API tests pass; Atlas connection and actual seed still require configured `MONGODB_URI` |
| 4. Authentication and traveler account | Registration/login/logout/current-user; cookie/session handling; protected routes and profile | Password hashes only; role checks and validation; auth flows and API checks pass |
| 5. Trip planning | Saved destinations and owner-scoped trip CRUD | Persistence, validation, ownership tests and usable responsive trip UI |
| 6. Mechanic discovery | Mechanic profile/onboarding, geospatial indexes, nearby query, map/list UI and manual location fallback | Correct GeoJSON ordering, bounded queries, location consent, attribution, functional discovery states |
| 7. Roadside request lifecycle | Create, assign/accept/decline/cancel/update/complete requests; traveler and mechanic dashboards | Valid transition enforcement, role/ownership checks, persistent status history and request tracking |
| 8. Reviews and admin | Completed-job reviews, content/account management, dashboard aggregates | Admin-only mutations, review constraints, database-backed charts and pagination |
| 9. Hardening and release readiness | Accessibility/responsive pass, security review, error handling, tests, docs and deploy configuration | Build/check results recorded, API collection usable, environment/deployment guide complete |

The user requested builds and tests after implementation phases. Run the checks appropriate to the active phase and fix failures before calling it complete. Do not treat this planning phase as a code verification phase.

## 9. Open decisions for implementation

Resolve these in the relevant phase rather than blocking planning:

1. **Resolved:** JavaScript ES modules and npm workspaces.
2. JWT cookie/refresh design and whether the API is same-site with the web app in deployment.
3. Mechanic onboarding: self-application plus admin approval, or admin-provisioned accounts.
4. Assignment model: traveler chooses one nearby mechanic versus a broadcast/dispatch workflow.
5. Whether bookings include payments, pricing/quotes, emergency calling, or real-time notifications. These are not assumed in the initial scope.
6. Destination/state editorial data source and initial Indian coverage.
7. Deployment provider, MongoDB hosting, Cloudinary configuration, privacy/retention and operational monitoring.

## 10. Phase 3 implementation — backend and MongoDB foundation

The current Express API remains a separate workspace. Its request path is route → validation middleware → controller → tourism service → Mongoose model. `createApp()` accepts injectable models and database readiness so API behavior can be tested without a live database.

### Runtime and startup

- `apps/api/src/config/env.js` validates `NODE_ENV`, `PORT`, `WEB_ORIGIN`, `MONGODB_URI`, connection timeout, and rate-limit configuration. Production startup requires `MONGODB_URI`; development can run without MongoDB.
- `apps/api/src/config/database.js` owns the Mongoose connection and disconnection. Development API startup without a URI keeps liveness available while database-backed tourism reads return `503`.
- `apps/api/src/server.js` connects before listening when a URI is present and closes the HTTP server and database on `SIGINT`/`SIGTERM`.
- `helmet`, an explicit credentialed CORS origin list, global rate limiting, Morgan, JSON size limits, Zod validation, and centralized JSON errors are configured in `apps/api/src/app.js`.

### Implemented model names and relationships

Mongoose models use timestamps, strict schemas, enums/ranges, indexes, and references:

- `User`: normalized unique email; `passwordHash` is `select: false` and omitted from JSON/object output.
- `State`: unique slug; published/type/name and text-search indexes.
- `Destination`: `stateId → State`; unique `(stateId, slug)`; published/category/name and text-search indexes.
- `Trip`: `userId → User`; ordered `destinations[].destinationId → Destination`; itinerary and date-range validation.
- `Mechanic`: unique `userId → User`; GeoJSON Point `[longitude, latitude]` with a `2dsphere` index; service references; verification and availability states.
- `Service`: active/category index and supported vehicle types.
- `Booking`: references User, Mechanic and Service; status, vehicle, address and GeoJSON location.
- `AssistanceRequest`: User and optional assigned Mechanic references; GeoJSON location and request-status indexes.
- `Review`: User, Mechanic and Booking references; 1–5 integer rating and unique booking index.
- `Notification`: User reference and user/read/time index.
- `Favourite`: User and Destination references; unique `(userId, destinationId)` index.

No write routes are enabled for the future account, trip, mechanic, booking, assistance, review, notification or admin modules. Their prefixes return `501 FEATURE_NOT_IMPLEMENTED`. Review eligibility (completed booking and same traveler) must be enforced in the future review service before a write route is added.

### Tourism endpoints

- `GET /api/v1/states`: published-only pagination, `q` search, and `type` filter.
- `GET /api/v1/states/:slug`: published state/UT detail plus its published destinations.
- `GET /api/v1/destinations`: published-only pagination, `q`, state slug, and category filters.
- `GET /api/v1/destinations/:slug`: published destination plus safe state summary.
- `GET /api/v1/health`: liveness; `GET /api/v1/health/ready`: database readiness.

List inputs are allowlisted and Zod-validated; pagination limits are 1–100. Search input is regex-escaped and the server constructs Mongo filters rather than accepting client query objects. Public destination responses contain no mechanic/customer location or user fields.

### Tourism seed mapping

`apps/api/src/services/tourismSeedData.js` maps the existing frontend catalog into State and Destination documents. Region fields map into State; each destination references its State by `stateId`, and its image plus source URL map into `images[0]`. The explicit `npm run seed:tourism --workspace @travelbharat/api` command uses stable slugs and `$setOnInsert`, so reruns preserve existing records and never delete. It is not run on API startup. `npm run db:indexes --workspace @travelbharat/api` explicitly applies declared indexes with `createIndexes()`; it does not drop/synchronize indexes. Existing frontend data remains the active fallback until a configured database is seeded and verified.

The seed mapper preserves the catalog’s regional activities and tips on State documents. The current destination catalog has no destination-specific activity/tip fields, so those Destination arrays are empty instead of duplicating regional text.

### Verification boundary

The API app, health route, error handling, query behavior, all schema validation, and seed mapping are tested without Atlas. A real Atlas connection, database indexes, read queries against persisted records, and seed upserts have **not** been verified because this workspace has no `apps/api/.env` and no `MONGODB_URI`. The frontend does not call the new read APIs yet and continues to use the existing local catalog.
