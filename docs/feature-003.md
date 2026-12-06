# Feature 003 — Worked solutions, visualization, expanded operations

## Scope / acceptance criteria
- Preserve original core and CLI; use Java services for exact outputs, no floating point mathematical answers.
- Add matrix/vector equality; manual elementary row operations with 1-based input; ambient basis, spanning, basis of span and subspace dimensions; batch transform, composition; polynomial basis and scaling. 45 studio operations + REF/RREF = 47 selectable computations.
- Render all REF/RREF snapshots in order below inputs/results. Fractions are stacked using HTML/CSS. Basic arithmetic derives displayed expressions from actual inputs and exact server results. Legacy Java traces are grouped into matrix/equation blocks; they are not a fully typed solution engine.
- Include SVG signed-magnitude matrix heatmaps, vector geometry, basis directions, system lines for 2 variables, sampled polynomial curves, and transformed grid for 2x2 inputs. Screen coordinates use approximate numbers; exact answers remain from Java. Higher dimensional input uses components, not an invented plane. Three-dimensional arrows use oblique projection, not interactive true 3D.
- Keep English/Vietnamese and Light/Dark, credits, original 8 calculator groups. Add a bilingual learning reference catalog based on implemented algorithms and the supplied Master Prompt. It is not a complete transcription of the instructor's syllabus.
- Provide deployable source configuration and instructions; no actual public hosting or billing without an authorized account. Docker is introduced only for production packaging, not the local preview.

## Files changed
- `frontend/src/Learning.jsx`: math typography, worked solution, figures, lesson library.
- `frontend/src/{Workspace,App}.jsx`: result/step layout, lesson navigation.
- `frontend/src/{catalog,i18n}.js`, `styles.css`: operations, version and style.
- `la-api/.../StudioService.java`: new library adapters; manual row operations use existing Rational and Matrix types.
- `preview/build-ui.cjs`: include new module; rebuilt offline assets/JAR.
- `Dockerfile`, `.dockerignore`, `render.yaml`, `START-STUDIO.cmd`, `docs/DEPLOYMENT-VI.md`: packaging and launch.
- Production HealthController and capacity filter: build not exercised in this environment.
