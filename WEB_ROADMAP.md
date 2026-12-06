# Roadmap: turn the Java engine into a learning website

## 0 — Release candidate (today)
Back up your current repo. Merge carefully, run all checks, work through the algorithms with pencil-and-paper examples, document supported operations and limitations. Commit the verified changes and tag only after checking the release. Do not claim the website or professor adoption before it exists.

## 1 — API and educational step model (1–3 focused workdays)
Keep the Java library as the only mathematical engine. Add a separate web module (e.g. Spring Boot with Maven); do not duplicate algorithms in JS. Initially use PrintStream capture for a plain-text trace, then introduce structured immutable RowOperation/Step records with snapshots and explanations. Keep exact rationals serialized as strings (e.g. "-3/7"). API endpoints: POST /api/rref, /api/solve, /api/inverse, /api/determinant, /api/spaces. Return result, status, pivots, steps, and a clear error code. Bound matrix dimensions, numerator/denominator digits and exponent magnitude before parsing; cap computational cost/trace size and concurrent requests. Add API integration tests and input validation.

## 2 — Frontend (2–4 focused workdays)
Use React + TypeScript or plain HTML/JS if time is short. Create a matrix input grid, fraction input, operation selector, result panel, and step-by-step player with previous/next controls. Provide a 3x3 example, rank-deficient example, inconsistent system and a worksheet where students predict the next row operation. Render math accessibly (KaTeX or equivalent). No user accounts or AI chat needed. Show rational/complex limitations explicitly. Make the page usable by keyboard and on mobile.

## 3 — Deployment and pilot (1–2 focused workdays)
Deploy a single Java web application or frontend + API on a hosting service that supports Java; select provider and costs at deployment time. Enable HTTPS, restrict CORS if separate origins, rate-limit and log errors without collecting student identities or input histories by default. Test real browsers and mobile. Publish a public URL, README, demo video and sample exercises. Ask the professor to review mathematical explanations and whether classroom use is allowed. Invite 3–5 willing classmates; do not imply endorsement or collect grades/identifiers. Ask permission before any survey or analytics. Track task success, incorrect answers, unclear steps and time to finish sample problems; document actual feedback and fixes.

## 4 — Follow-up
Ship fixes and add topics based on classroom needs. Possible roadmap: row space visualization, polynomial transformations, exact rational cases first, approximate QR/SVD/eigenvalues later as separately labeled numerical modules. Keep FocusLoop a separate project. Estimates assume existing Java code is understood and no major academic conflicts; they are not guaranteed deadlines.
