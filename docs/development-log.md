# Development log

## Session 002 — Preview 0.1 (2026-12-04)

- Existing admissions v0.1.2 source migrated to la-core without package renaming. All original algorithms and CLI retained. Matrix.zero added; RREF shared internal algorithm supports REF and immutable structured row snapshots. Added ReductionChecks and JUnit adapter.
- Added la-api response DTO, validation and shared service; Spring Boot entry, MVC controller, exception handling, integration test and Maven module configuration.
- Added React UI with JSX, JS model, fetch API, translations, independent theme/mode preferences, flags in settings and SVG matrix-state map. Initial release is REF/RREF only; no inactive controls for unimplemented calculators.
- Offline adapter added for immediate local evaluation because Maven/npm registries were unreachable: JDK HTTP server, constrained preview JSON codec, React 16 compatibility entry (production entry uses React 18 Hooks), compiled JS and bundled runtime. Do not deploy the local adapter publicly.
- Verification actually executed: Java 21 javac --release 17 -Xlint:all; legacy suite 1,327 assertions / 11 groups including 150 seeded matrices; new structured REF/RREF replay checks; Node tests 2/2; 11 HTTP cases against real preview server; Chromium rendered shared frontend and exercised next step, theme, language, Explore, invalid-cell preservation, new fraction input, mobile overflow. Browser tests used a Python HTTP bridge and localStorage double due to direct-navigation restrictions. No browser JS errors in final run.
- Not verified: Spring Boot / Maven / JUnit execution, React 18 / Vite dependency build, direct navigation and browser persistence across reload, PowerShell on Windows, clipboard, production load/security/deployment. No public URL.
- Next: user reviews preview, verifies local browser and selects any UX changes; then verify dependency builds, improve public deployment security and release pipeline before adding next feature (matrix operations). No new web calculator until review.

## Session 003 — Preview 0.2 / expanded calculators

- Added Feature 002: 32 operations across seven categories, preserving REF/RREF (34 total selectable computations), both language and theme settings, and the original Java library. Added credits exactly as requested: Created by: Minh Nhat Nguyen; Instructor: Luke Rawlings. Credits are not an endorsement or claim of unaided development.
- New files: `frontend/src/catalog.js`, `frontend/src/Workspace.jsx`, `StudioService.java`, `StudioController.java`, `StudioControllerTest.java`, `preview/tests/studio_checks.py`, `preview/tests/expanded_browser_checks.py`, `docs/feature-002.md`, `docs/source-guide.md`.
- Modified: `App.jsx`, `styles.css`, `i18n.js`, `ReductionService.java`, `ApiExceptionHandler.java`, `PreviewServer.java`, `preview/build-ui.cjs`, bundled preview assets, README and docs. No core algorithm source modifications. No SQL/database.
- Verified: legacy 1,327 assertions; REF/RREF structured checks; 32 example and 8 error/status cases over HTTP; 11 old HTTP checks; two Node tests; all 32 expanded UI examples in Chromium via HTTP bridge. Spring/JUnit and production React builds remain unverified.
- Next: review expanded preview; verify production build; implement structured steps and additional geometry, then production safety and public deployment. No public URL provisioned.


## v0.3 — Worked solutions and visualization
See feature-003.md and DEPLOYMENT-VI.md. Core source unchanged in this release. 13 new studio operations. Java legacy suite 1,327 assertions passed, structured REF/RREF checks passed, default HTTP examples 45/45, 8 additional invalid/status cases, 11 reduction HTTP cases, and 2 JS tests passed. Production Maven/Vite/Docker and actual hosting remain unverified; do not claim a live public URL.

Final Chromium bridge run: 45/45 calculator defaults; lesson library, formatted steps and figures, invalid-cell recovery, exact fraction result, 90° rotation, Vietnamese/Dark mode, credits, and mobile viewport passed. Browser used inline frontend assets, a Python HTTP bridge to the actual Java server and a localStorage test double; public network and production packaging were not tested. The original `la-core` tree is byte-identical to v0.2.

## v0.4 — animation laboratory
Added a modular visualization timeline and interactive SVG scenes, without changing la-core or backend mathematical APIs. See feature-004.md for scope, tests, and remaining specialized scenes. Updated local launch port to 8084. Production uses the existing Dockerfile and Render deployment configuration. The local preview server remains loopback-only.
