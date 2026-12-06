# Feature 001 — Row reduction vertical slice

Approved visual direction: academic navy/blue/teal, independent Study/Explore and Light/Dark preferences, English (US) and Vietnamese (VN). Deliver a small usable site before expanding the library.

## Scope and acceptance
- Add an explicit REF option sharing the existing RREF algorithm; retain public APIs and CLI traces. Add an immutable structured result and snapshots, optional recording, zero-based indices internally, one-based labels in UI.
- Browser matrix editor accepts integer, decimal, fraction, preserves other cells on input errors; dimensions 1–8, 24 characters per entry (UI), no exponent notation. JSON request uses canonical integer-string numerator/denominator; bounded body and response. Exact rational results, pivot columns, rank, nullity, forward/backward navigation; Study/Explore separate from appearance. English/Vietnamese UI and explanations. Persist preferences locally. No external accounts.
- Core remains independent of HTTP. Existing packages and all source/test files retained, with only layout migration into la-core. No renames/deletions. Add Spring MVC endpoint, DTO mapper/service, test. Local-only JDK HTTP preview is an explicitly temporary adapter because Maven/npm downloads are unavailable; production frontend uses React hooks and JSX; local preview uses the available React 16 runtime and class wrapper only. Both adapters use the same Java service and frontend view.
- Test all previous checks; REF/RREF equality and immutable snapshots, replay operations, zero and fractional matrices, dimension errors; HTTP success and bad input; browser editing, language, theme, steps, responsive layout.
- Out of scope: all other web calculators, vector graphics, public deployment, arbitrary-angle rotation, user accounts. Review this slice before implementing next feature.

## Files
Core: RREF.java (shared trace and REF), Matrix.java (zero factory), education/RowOperationStep.java and education/EliminationResult.java, verification/ReductionChecks.java and JUnit adapter. API: ReductionService.java, ReductionController.java, ApiExceptionHandler.java, LinearAlgebraApplication.java, ReductionControllerTest.java. Frontend: App.jsx, model.js, i18n.js, api.js, main.jsx, styles.css, index.html, package.json, vite.config.js. Preview: PreviewServer.java, Json.java, offline.jsx, vendor runtimes and build scripts. Root/module POMs, README, docs and run scripts. Existing public signatures retained; no package changes. Local preview binds loopback only; not production hosting.
