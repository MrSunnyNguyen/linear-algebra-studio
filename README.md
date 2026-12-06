# Linear Algebra Studio — Preview 0.4

An interactive educational workspace: Compute, Explain, Visualize. 47 selectable computations (45 extended calculators plus REF and RREF) use exact rational arithmetic. This is an expanded local preview, not the finished production MVP.

Created by: Minh Nhat Nguyen  
Instructor: Luke Rawlings

The project has received AI-assisted implementation and documentation support. Instructor credit identifies the course instructor; it does not imply endorsement or independent review.

## Quick start (Windows / VS Code)

**Double-click `START-STUDIO.cmd` in the project root** or run `java -jar linear-algebra-studio-preview.jar 8084` and open `http://127.0.0.1:8084`. The alternate port helps distinguish older local servers.

1. Install Java JDK 17 or 21 if needed. In VS Code choose File > Open Folder and select this directory. Install Extension Pack for Java if you want Java editing/debugging.
2. Open Terminal > New Terminal (PowerShell). Run `java -version` (must be 17+).
3. Run `java -jar .\linear-algebra-studio-preview.jar`.
4. Open `http://127.0.0.1:8080` in a browser. If the port is busy, run `java -jar .\linear-algebra-studio-preview.jar 8081`, then use port 8081.
5. Try a custom matrix, REF/RREF, the continuous worked solution below the result, and Settings > Light/Dark, English (US)/Tiếng Việt. Study and Explore are independent of the theme. Ctrl+C stops the server. This address is local to your computer, not a public URL.

Alternatively use VS Code Tasks: Run Task > Studio: start local preview. No Maven, npm, account, or internet access is required to run the prebuilt local JAR. It includes a temporary loopback-only JDK HTTP adapter and legacy React 16 runtime solely for offline evaluation; never deploy this JAR publicly. The production sources use Spring Boot and React 18 with Hooks, and share the same Java service and React view.

## Normal development (Spring Boot + React)

Install JDK 17+, Apache Maven 3.9+, Node.js 22 LTS, and npm. In two VS Code terminals from the project root:

Terminal 1:
```powershell
mvn clean install
mvn -pl la-api spring-boot:run
```
Terminal 2:
```powershell
cd frontend
npm install
npm run test
npm run dev
```
Open the Vite URL printed in the terminal (normally http://localhost:5173). API requests are proxied to port 8080. Stop the offline preview before starting Spring Boot. These dependency-based commands are supplied for local verification; Maven/npm registry downloads were unavailable during creation, so the full Spring Boot / React 18 builds have not been executed here.

## Build and test the offline preview from source

`powershell -NoProfile -ExecutionPolicy Bypass -File .\build-preview.ps1` (Windows), or `bash build-preview.sh` (Linux). This recompiles Java, executes the old verification suite and new reduction checks, and packages the included built frontend. If editing frontend JSX, rebuild the offline JS with Node and TypeScript (`npm install --prefix preview typescript`, then `node preview/build-ui.cjs`); for normal production changes use Vite (`npm run build` in frontend). The TypeScript compiler here only transpiles JSX for the offline artifact; application source is JavaScript, not TypeScript.

Other checks: `node --test frontend/src/api.test.js`; with preview running `python preview/tests/http_checks.py`; optional Chromium bridge test: install `playwright requests` for Python, run `python -m playwright install chromium`, then `python preview/tests/browser_checks.py` (set CHROMIUM_PATH if using system Chromium). Browser harness uses real HTTP requests through Python and inline assets, since direct browser navigation was blocked in the evaluation environment. It uses an in-memory localStorage test double. Direct navigation, clipboard permissions and true persistence across page reloads remain to be verified on a normal browser.

Legacy CLI remains available: `java -cp linear-algebra-studio-preview.jar cli.Main`.

## Architecture and boundaries

- la-core: original 33 Java classes, original packages and tests; adds Matrix.zero, REF and structured row steps. Spring-free.
- la-api: shared ReductionService and response DTO, Spring MVC controller and exception handling. `POST /api/matrices/ref` and `POST /api/matrices/rref` accept `{"matrix":[[{"numerator":"1","denominator":"3"}]]}`. Return exact fraction objects, pivot indices (zero-based), rank, nullity and ordered snapshots. Initial step is included. UI uses one-based row/column labels.
- frontend: React JSX, Hooks entry, matrix editor, settings, i18n, API calls and SVG matrix map. No duplicate elimination code in JS.
- preview: local adapter only. 1–8 rows/columns, 24 input characters per cell (server accepts up to 24 digits per integer), no exponent notation, 16 KiB request body limit. These are initial preview limits, not a complete public-server security model.

## Public deployment (not yet performed)

See [Vietnamese step-by-step deployment guide](docs/DEPLOYMENT-VI.md). The included Dockerfile builds React and Spring Boot in one production image. The optional Render configuration defaults to Free; choose a paid instance only after agreeing to the cost. Docker/production build has not been verified here.

For a single production origin, build React (`npm run build` inside frontend) and copy the contents of `frontend/dist` into `la-api/src/main/resources/static/`, then run `mvn clean package` from the root. The Spring Boot executable JAR in `la-api/target/` can serve both frontend and API. Before publishing, verify the full build, dependency security, HTTP and end-to-end tests, input and computational limits, concurrency/rate limiting, and hosting configuration. Use a Java-capable HTTPS host; GitHub Pages alone cannot run a Java server. After an actual deployment, copy the host-assigned HTTPS URL and test it in an incognito window and from another device. No hosting account or public URL has been created.

## Current limits

The website includes all seven extended calculator categories and REF/RREF. Both modes include input-derived figures: signed matrix heatmaps, vectors, oblique 3D projections, basis directions, two-variable system lines, polynomial curves, and 2D transformed grids where applicable. Explore adds row-state maps. Formula explanations and UI labels are bilingual; legacy calculation traces and some API errors remain English. REF/RREF has fully structured row-operation snapshots. Basic arithmetic has input-specific equation rendering; several complex algorithms use formatted legacy traces and some operations only rule/result explanations. General eigenvalues, arbitrary irrational rotations, rank-zero CR, and zero-sized matrices are not supported. Least Squares does not guarantee the minimum-norm solution for rank-deficient inputs. Some less-used library methods remain CLI/Java-only. The preview is not production ready. See `docs/feature-001.md` and `docs/development-log.md` for scope and verification.

## Expanded source and verification

See `docs/source-guide.md`, `docs/feature-002.md`, and `docs/api-design.md`. All frontend source is in `frontend/` (HTML, CSS, JavaScript, JSX). There is no database.

Run the expanded HTTP checks with the preview server running: `python preview/tests/studio_checks.py` (requires Node to read the example catalog). Optional UI test: `python preview/tests/v03_browser_checks.py` (requires Python Playwright, requests and Chromium; uses a bridge as described above). The Spring MVC test `StudioControllerTest.java` is included but not executed here.

## Public website name

Use the repository/service slug `linear-algebra-studio` (or an available variant), not a name containing AI or ChatGPT. A host-assigned domain will be a real address only after deployment; a custom domain can be configured if you own one. The local address `http://127.0.0.1:8080` already contains neither term. The product title is Linear Algebra Studio. Do not share the local URL with classmates as a public address.

## v0.4 interactive animation lab
Open a calculator, calculate, and switch to Explore Mode. Scroll to Mathematics in motion. Play/Pause, timeline, speed, before/after and compare work from the calculated data. Drag to pan in 2D or orbit in 3D, Shift+drag to pan in 3D, wheel or buttons to zoom. At Before in a 2D transform, drag the blue input vector endpoint to submit a new exact decimal input. For reductions, the timeline displays exact Java row-operation states. Some operations currently have output reveal instead of a dedicated mathematical animation. See `docs/feature-004.md`.
