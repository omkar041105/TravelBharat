# Project Instructions for Agents and Contributors

## Scope and workflow

- TravelBharat is a MERN tourism discovery and roadside-assistance marketplace. Read `README.md`, `ARCHITECTURE.md`, and `PROJECT_PROGRESS.md` before making changes.
- The workspace started empty and Phase 1 now provides the web/API scaffold. Implement only the phase the user explicitly requests; do not start later milestones automatically.
- Follow the user's phase-by-phase workflow: inspect before editing, make focused changes, explain decisions, and update `PROJECT_PROGRESS.md` and `README.md` as implementation advances.
- Keep architecture modular. Prefer small, reviewable changes and avoid unrelated rewrites.

## Product and security constraints

- Do not add AI APIs or AI features.
- Do not hardcode production destinations, mechanics, credentials, or secrets. Curated content must be stored and served through the database/API; development fixtures must be clearly isolated from production content.
- Hash passwords with bcrypt. Never return password hashes or expose secrets in client bundles, logs, or committed files.
- Enforce authentication, role authorization, ownership checks, input validation, and upload constraints on the server. Hiding a UI control is not authorization.
- Use environment variables and keep only placeholder values in `.env.example`.
- Obtain consent before browser geolocation; support manual location entry and display OpenStreetMap attribution.
- Provide loading, error, success, and empty states for real data flows. Ensure forms and controls have accessible labels and keyboard behavior.
- Respect `prefers-reduced-motion` in animation systems.

## Implementation checks

- Do not claim a build, test, or verification passed unless it was actually run and its result inspected.
- Add/run checks appropriate to a requested implementation phase; do not broaden the phase into unrelated features.
- Update the README with the actual commands and configuration once the project is runnable.
- Keep the architecture and progress notes aligned with decisions made during implementation.
