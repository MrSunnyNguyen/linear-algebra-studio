# Source guide — how the website uses the Java library

Created by: Minh Nhat Nguyen  
Instructor: Luke Rawlings

## Frontend files (editable source, not minified bundle)

| File | Role |
| --- | --- |
| `frontend/index.html` | HTML entry, root element |
| `frontend/src/main.jsx` | React 18 entry, Hooks and state subscription |
| `frontend/src/App.jsx` | Shell, sidebar, Settings, REF/RREF workspace |
| `frontend/src/Workspace.jsx` | Extended editor, request handling, results, SVG vectors |
| `frontend/src/catalog.js` | Operation catalog, examples, bilingual educational descriptions |
| `frontend/src/styles.css` | Responsive layouts, color variables, light/dark themes |
| `frontend/src/api.js` | Exact string conversion of fractions and reduction API calls |
| `frontend/src/model.js` | REF/RREF model and localStorage preferences |
| `frontend/src/i18n.js` | Base interface translations |

React uses JSX (HTML-like markup inside JavaScript). `preview/assets/app.js` is generated; edit the source instead.

## Actual call chain

1. `Workspace.jsx` converts edited string cells into objects `{numerator: "1", denominator: "3"}` using `rationalValue()` from `api.js`.
2. `fetch('/api/studio/add', ...)` sends the matrix and second matrix to the server.
3. `StudioController.java` (Spring) or `PreviewServer.java` (offline) calls `StudioService.calculate()`.
4. `ReductionService.parseMatrix()` validates the JSON and creates a `core.Matrix` of `numeric.Rational` values.
5. `StudioService` calls the existing mathematical methods in `la-core`. For addition: `a.add(b)`; for RREF: the original `ReductionService` calls `RREF.explain()`.
6. The service converts rational objects to string-valued JSON, and React renders result sections. It does not compute the mathematical answer in JavaScript.

## Mapping to existing Java classes

| Workspace | Core class or method |
| --- | --- |
| Matrix | Matrix, MatrixMultiplication, Determinants, InverseMatrix, CRFactorization |
| REF/RREF | RREF, EliminationResult, RowOperationStep |
| Vector | Vector |
| Systems | LinearSystem, LeastSquaresMethod |
| Spaces | RankNullity, ColumnSpace, RowSpace, NullSpace, Basis, Dimension, LinearSystem |
| Transformations | LinearTransformation |
| Eigenanalysis | Eigenvalues, Eigenvectors |
| Abstract | Polynomial, PolynomialSpace, MatrixSpace, AbstractLinearMap |

## Storage

No database is created. The application computes requests in memory without storing them in a database. `localStorage` stores only UI preferences. Server/hosting logging policies must be reviewed before public use. SQL scripts would not serve a current requirement.

## Build

The main source uses Spring Boot, Maven and React 18. The included local-only JAR uses the existing offline JDK adapter and compatibility runtime. The two use the same Java service and view source. Never deploy the preview adapter publicly. See README for commands and production deployment.

## v0.3 additions
`frontend/src/Learning.jsx` is the presentation layer for stacked fractions, matrices, input-specific equations, formatted Java traces, SVG visualizations and the lesson catalog. `StudioService` computes the exact results; the figures convert rational values to approximate numeric coordinates only for drawing. `docs/feature-003.md` documents scope and limits. `docs/DEPLOYMENT-VI.md` provides the production deployment steps.
