# Feature 002 — Extended calculator workspaces

## Specification

Expose the existing Java computations to a single reusable calculator workspace. Preserve the REF/RREF structured result contract, old CLI and existing core packages. Add 32 operations through a common adapter, seven navigation categories, bilingual labels and formulas, and credits. No database, account system, or duplicate arithmetic in JavaScript.

## Design and files

- New `frontend/src/catalog.js`: operation metadata, examples and translations.
- New `frontend/src/Workspace.jsx`: reusable editor, validation, result rendering, exact data and optional 2D SVG visualization. Class component for the existing offline React compatibility runtime; production root continues to use Hooks.
- Modified `frontend/src/App.jsx`, `i18n.js`, `styles.css`: navigation, credits, appearance and version.
- New `la-api/.../services/StudioService.java`: Java adapter for all expanded calculations. Each response has typed sections and an optional legacy text trace. No duplicate mathematical algorithms.
- New `la-api/.../controllers/StudioController.java`: Spring REST endpoint; shared bounded input parsing in modified `ReductionService.java`.
- Modified `ApiExceptionHandler.java`, `PreviewServer.java`: handle unsupported mathematical cases as errors, route local requests to the same service.
- Modified `preview/build-ui.cjs`: package new modules; bundled assets and preview JAR rebuilt.
- New `preview/tests/studio_checks.py`, `expanded_browser_checks.py`, `la-api/.../StudioControllerTest.java`: examples and error cases, user workflows, Spring integration tests.
- Documentation and version labels updated. Core and existing CLI source unchanged. Existing `POST /api/matrices/{ref,rref}` contract preserved.

## Acceptance and verification

Every operation accepts a user-defined example, returns exact fractions, and retains correct cells if another cell is invalid. Incompatible dimensions disable calculation. Mathematical errors are reported without clearing inputs. Existing REF/RREF results and navigation remain unchanged. Seven topic categories, credits, two languages and themes remain available. Geometry uses only coordinates returned by Java (plus input coordinates), converted to screen pixels for drawing.

Verified: javac release 17 on JDK 21 with -Xlint:all; 1,327 legacy assertions; structured reduction checks; 32 independently expected HTTP example results plus eight error/status cases; original 11 HTTP checks; two Node rational-input tests; Chromium bridge test for all 32 operation UI examples, one edited exact input, invalid cell preservation, 90-degree rotation, language/theme and mobile width. The browser test loads bundled assets and proxies HTTP calls to the running Java server; it does not establish direct navigation or browser storage persistence in production.

Not verified: Spring MVC/JUnit tests and full Vite/React 18 build (Maven unavailable and npm dependencies not installed). Windows script execution and public hosting. Only REF/RREF use structured replayable steps; several new operations supply legacy English calculation traces and others provide a formula, description and exact result. Translate and structure those traces in subsequent features. No database is required. Input size bounds are not a substitute for production rate limiting, security/dependency review and computational budgets.

Review gate: awaiting user acceptance. Next recommended task: verify Spring Boot and React build on the user's computer, then finish structured educational steps and deployment readiness before publishing.
