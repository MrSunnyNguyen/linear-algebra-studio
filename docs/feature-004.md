# Feature 004 — Interactive animation laboratory (incremental preview)

## Specification
- Preserve existing 47 operations and exact Java calculation, worked solutions, credits, languages and themes.
- Study/Explore switches retain active input and result. Explore displays a lab after successful calculation (or immediately for the precomputed reduction example).
- Playback: play, pause, previous/next, before/after, replay, loop, timeline, 0.25–2x speed, opt-in motion.
- Show user-derived geometric coordinates. Canonical rotations use angular interpolation; other square maps use a labeled illustrative linear path (may become singular). Exact endpoints use the Java response.
- 2D panning/zoom and 3D orthographic orbit with SVG. Camera updates do not change mathematical data. In 2D transform, dragging the blue vector endpoint while at Before submits rounded decimal input to Java when released.
- Row reduction shows exact successive Java snapshots with a visual transition. Matrix results without a dedicated trajectory reveal exact output cells; basis and vector results without a specialized scene reveal computed objects. No fake algorithmic trajectory.

## Implementation / limits
`frontend/src/visualization/animation.js` contains pure math and timeline helpers; `ExploreLab.jsx` owns playback and rendering. No new runtime dependencies. SVG rotating orthographic view is an interim choice for compatibility with the offline preview; not yet Three.js/WebGL. Non-square maps, mixed-domain subspaces, polynomial, matrix multiplication, CR, solve and other specialized scenes need deeper animation support. General input and output are still available in the existing result/solution panels. Touch dragging and comprehensive reduced-motion preferences remain to be tested. The 3D orbit is not 3D vector editing. KaTeX and fully structured traces for all algorithms remain future work.

## Acceptance and checks
- Java compile and original 1327 assertions + structured reduction checks pass.
- 45 HTTP calculator examples and 8 additional error/status cases pass.
- 6 Node tests pass (2 original, 4 visualization).
- Chromium using local test bridge: 45 calculator browser examples passed before final minor UI corrections; animation test covers rotation, shear, pause, timeline, before/after, input drag and server recomputation, mode preservation, 3D orbit invariance and mobile width.
- Spring Boot/React production dependency install and Docker build are not verified in the offline environment. No public deployment is certified by local tests.
