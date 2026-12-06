# Linear Algebra Studio — Phase 0 audit

Date: 2026-12-04. Status: audit completed on available baseline; migration awaiting approval.

## Baseline and verification
- Archive: `linear_algebra_v0.1.2_admissions.zip` (33 production Java files, 8 test files).
- SHA-256: `3a6753e6a50308edd1d0321e81863fa12ed9b5c92c39afe23696f65e7e256205`.
- JDK 21.0.12.1, Linux; `bash run-checks.sh` compiled with `--release 17 -Xlint:all` and passed 1,327 assertions across 11 groups, including 150 seeded random integer matrices (dimensions 1–5).
- All 19 inputs in CLI_EXAMPLES.md executed separately with quit; exit code 0, no reported Error, two command prompts, no stderr. This is a smoke test, not exhaustive output verification.
- Maven absent; JUnit adapter, Maven packaging and Windows PowerShell not executed. No API or browser tests exist yet. Local edits after the archived version are not available.

## Inventory
| Package | Existing files | Assessment |
|---|---|---|
| numeric | Rational | BigInteger, normalized immutable exact arithmetic; retain |
| core | Matrix, Vector | Immutable with defensive copies, rectangular matrices, arithmetic, transpose, identity, dot/cross; no dedicated Matrix.zero factory |
| algorithm | RREF, InverseMatrix, Determinants, MatrixSupport | Elimination works in exercised cases; RREF shared by inverse and solve; no public REF or structured trace |
| algorithm | MatrixMultiplication, CRFactorization, MatrixAlgorithms | Multiplication trace duplicates computation; CR rejects rank zero; MatrixAlgorithms is unused duplicate backup |
| algorithm | LinearSystem, LeastSquaresMethod, LinearTransformation | Existing solver, least squares and maps; no batch transform method |
| spaces | Basis, ColumnSpace, Dimension, LeftNullSpace, NullSpace, RankNullity, RowSpace, Span | Reuse; original pivot columns handled correctly; repeated reductions |
| eigens | Eigenvalues, Eigenvectors | 2x2 rational eigenvalue computation; eigenspace basis for supplied rational eigenvalue; preserve outside initial web scope unless approved |
| AbstractVectorSpace | VectorSpace, CoordinateSpace, RationalVectorSpace, Polynomial, PolynomialSpace, MatrixSpace, AbstractBasis, AbstractLinearMap | Finite-dimensional spaces over Q; retain |
| cli | Main, LearningSteps | Preserve examples, field-level recovery and CLI display; later adapt to structured traces |
| test/verification | Checks, CoreChecks, AlgorithmChecks, SpaceChecks, AbstractChecks, CliChecks, AllChecks, LibraryTest | Existing checks plus JUnit adapter; expand tests, preserve baseline |

## Risks and gaps
- P0 before public API: unbounded Rational.parse decimal exponents and digit lengths, BigInteger growth, matrix size, step counts, request size and execution budgets. Enforce web boundary constraints before expensive parsing/allocation. No stress test attempted.
- P1: RREF.reduce currently returns Matrix and optionally prints text; no typed snapshots/pivots/operations. Inverse and determinant require PrintStream; do not parse console output. REF is missing as a public operation. Reuse one elimination implementation with explicit modes and optional trace.
- P1: row/pivot indexes in CLI are often zero-based; define internal convention and one-based educational display.
- P1: arbitrary-angle exact rotation cannot generally be represented in Q; exact rational rotation matrices/presets first; label approximation if introduced later.
- P2: no Matrix.zero factory (zero entries already supported); no batch transformation; no zero-sized matrix support (CR zero rank unsupported); avoid broad representation redesign for MVP.
- P2: duplicate multiplication/backup algorithms and repeated pivot/rank computation; consolidate incrementally, never delete backup without approval.
- P2: POM version 0.1.0-SNAPSHOT differs from README 0.1.2; update deliberately in migration.

## Migration plan (proposed)
1. Freeze archived baseline and agree scope and naming. Preserve packages and existing CLI in first migration; standard Maven source layout under la-core, la-api depends on la-core; root aggregator. Package rename to com.las.core is a separate reviewed change.
2. Phase 1: core stabilization — zero factory, input boundary policy/spec and tests; keep BigInteger; confirm Maven/JUnit on actual environment.
3. Phase 2/3: shared REF/RREF elimination and structured result design. Introduce typed steps, immutable snapshots, pivot metadata, optional tracing; maintain old RREF API and internal pivot-limit behavior. Each feature separately reviewed.
4. Phase 4: Spring Boot API with controllers/services/mappers/DTOs; exact numerator/denominator strings, errors and limits. First endpoint RREF; integration tests.
5. Phase 5: React JSX/JavaScript/CSS, matrix editor and RREF result/step display, Fetch API. First vertical slice before expanding features.
6. Phase 6: SVG vectors, matrix transforms, rational presets, Study Mode default and Explore Mode.
7. Phase 7: regression tests, browser/accessibility/responsive checks, deploy, professor/classmate pilot.

## Development log — 2026-12-04
- Read master prompt and inspected available archive. Compiled and ran independent checks and CLI smoke tests.
- Production files created/modified: none. This report is documentation only.
- Remaining issues: verify user's current local baseline if changed; Maven/JUnit verification; approve migration and Feature 001 scope.
- Next recommended task: agree baseline/package strategy, then specify and implement core stabilization (Matrix.zero and mathematical tests, one feature at a time), followed by elimination/structured traces. No website implementation started.
