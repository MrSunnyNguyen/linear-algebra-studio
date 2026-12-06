# API design — preview

Both POST /api/matrices/ref and POST /api/matrices/rref require application/json. Request: {"matrix":[[{"numerator":"2","denominator":"3"}]]}. Input entries are rational objects with integer strings, nonzero denominator. Response: success, operation, result (rational matrix), rank, nullity, pivotColumns (zero-based), steps (stepNumber starts at 1 including initial state; operation INITIAL/SWAP/SCALE/REPLACE; targetRow/sourceRow/pivotColumn zero-based, -1 if not applicable; factor rational or null; matrixAfter). SCALE uses multiplication by factor; REPLACE adds factor times source row to target. UI descriptions are localized from typed operations; no trace parsing. Invalid data -> 400, oversized body -> 413. Local adapter additionally rejects wrong method 405 and non-JSON content 415. Spring handles unsupported requests through framework defaults. API is preliminary, not a production contract until integration tests pass.

## Extended calculator endpoint (Feature 002)

`POST /api/studio/{operation}`. `matrix` is a rectangular 1–8 by 1–8 array of rational objects. Vectors are represented as a one-row matrix. Some operations require `second` (same representation) and/or `scalar` (one rational object). All integers are string-valued, at most 24 digits. 16 KiB request limit. The UI catalog defines which inputs each operation uses.

Response: `{"success":true,"operation":"add","sections":[{"label":"result","kind":"matrix","value":[[{"numerator":"1","denominator":"2"}]]}],"trace":"..."}`. Kinds: `matrix`, `vector`, `basis` (list of vectors, empty for zero space), `rational`, `number`, `boolean`, `text`. Labels are translated in `catalog.js`. Trace is optional human-readable English text from the existing Java implementation, not structured replay data. The original REF/RREF endpoint retains its structured contract.

Operations: add, subtract, multiply, scale, transpose, identity, zero, determinant, inverse, cr, vector-add, vector-subtract, vector-scale, dot, cross, solve, least-squares, spaces, rank, column-space, row-space, null-space, left-null-space, basis, independence, span, transform, eigen, eigenspace, matrix-space, abstract-map, polynomial.

Errors: 400 invalid or unsupported computation, 413 oversized body, 415 unsupported media type. Preview and Spring error envelopes have slight differences, but both provide a message. No Java stack trace is exposed in the normal expected-error responses. Production security and consistency review remains pending.
