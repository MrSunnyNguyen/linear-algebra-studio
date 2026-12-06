# Linear Algebra Learning Toolkit — v0.1.0 development candidate

An educational Java library with exact rational arithmetic and a terminal client. Java 17+ (JDK 21 recommended for VS Code). No runtime third-party dependencies. Maven and JUnit are optional for running the formal test adapter.

## Run on Windows
Open the project root (the folder containing `pom.xml`) in VS Code. Install Extension Pack for Java and select JDK 21 using `Java: Configure Java Runtime`. In PowerShell, check `java -version` and `javac -version`.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\run-checks.ps1
java -cp out cli.Main
```

The script compiles source and dependency-free checks and runs `verification.AllChecks`. It deliberately excludes the JUnit adapter. On Linux, use `bash run-checks.sh` and `java -cp out cli.Main`.

For formal JUnit tests install Maven (https://maven.apache.org/install.html), check `mvn -v`, and run:

```text
mvn clean test
mvn package
java -jar target/linear-algebra-0.1.0-SNAPSHOT.jar
```

In VS Code open Testing (flask icon) and run `LibraryTest`. Allow Maven to import dependencies. Do not configure unmanaged source paths on top of this Maven project; the pom already maps `src` and `test`. If the project is stale, run `Java: Clean Java Language Server Workspace` from the command palette, then reopen.

## CLI example
Enter the following lines separately:

```text
solve
2 3
1 2 3
2 4 6
1 2
quit
```

Expect INFINITE, particular solution `[1, 0, 0]`, homogeneous basis `[[-2, 1, 0], [-3, 0, 1]]`. Enter `help` for all commands. Entries accept integers, decimals and fractions. Row-operation indices in the existing trace are zero-based. Interactive CLI caps matrices at 20x20, vectors at 50 entries and polynomial degree at 30; these are not universal engine limits or adequate web security limits.

## Source layout and public API

- `numeric.Rational`, `core.Matrix`, `core.Vector`: immutable exact numbers, matrix/vector operations; added `Vector.cross` for 3D.
- `algorithm`: RREF, inverse, determinant, CR, multiplication traces, `LinearSystem.solve(A,b)`, `LeastSquaresMethod.solve(A,b)`, `new LinearTransformation(A)`.
- `spaces`: `ColumnSpace.basis(A)`, `RowSpace.basis(A)`, `NullSpace.basis(A)`, `LeftNullSpace.basis(A)`, `RankNullity.compute(A)`, `Basis.fromGenerators(vectors)`, `Span.contains(generators,target)`, `Dimension.ofSpan(generators)`.
- `AbstractVectorSpace`: `VectorSpace<T>`, `CoordinateSpace<T>`, `RationalVectorSpace`, `Polynomial`, `PolynomialSpace`, `MatrixSpace`, `AbstractBasis`, `AbstractLinearMap<S,T>`.
- `eigens`: exact rational eigenvalues for 2x2; eigenspace basis for any square matrix with a supplied rational eigenvalue.
- `cli.Main`: menu/command interface and examples. `MatrixAlgorithms` is an unchanged legacy backup, not used by new production modules.

### Mathematical conventions
- The scalar field is Q, not arbitrary real/complex numbers. Polynomial degree at most d gives dimension d+1; zero polynomial degree is represented by -1. Matrix coordinates are row-major.
- Empty basis represents the zero subspace. Core Matrix/Vector do not represent zero-sized objects; abstract ambient spaces must have positive dimension. CR of a zero matrix is unsupported.
- `LinearSystem.Result` reports UNIQUE, INFINITE, or INCONSISTENT; `particular` is empty for inconsistent systems. `homogeneousBasis` is the kernel of A in all cases, not a solution set for inconsistent systems.
- Least squares solves exact normal equations; for deficient rank chooses free variables zero, not necessarily minimum norm. `residual = b - Ax`; `squaredError = residual.dot(residual)`.
- No general eigenvalue solver, QR/LU, arbitrary abstract fields, or general vector-space axiom prover. No website yet.

## Testing and verification
The dependency-free test suite was compiled using JDK 21 with `--release 17 -Xlint:all` and executed successfully. See `TEST_REPORT.txt`. Maven/JUnit execution and VS Code GUI were not verified in the build environment because Maven and internet dependency access were unavailable. `LibraryTest` is an adapter around the same independently executed checks, not a separately verified JUnit run.

Tests are in `test/verification`: CoreChecks, AlgorithmChecks, SpaceChecks, AbstractChecks, CliChecks. Add independent hand-calculated fixtures and regression tests before publication. See `WEB_ROADMAP.md` for suggested next steps. Review and understand the contributed implementation before using it in coursework or applications; accurately describe your own contributions and AI assistance.

## v0.1.1 CLI learning update

See CLI_EXAMPLES.md for all 19 command inputs and CLI_SAMPLE_OUTPUT.txt for captured output.
The CLI now provides input examples, row-form matrix results, and additional learning traces.

## v0.1.2 CLI input recovery

Examples now show the exact prompt labels. Type only the values after the labels.
For invalid input, choose `retry` to correct the current field or `quit` to exit.
Incorrect row length retries that row only; invalid individual numbers retry that entry only.
Matrix dimensions are validated before row input; dependent dimensions and vector lengths are checked against prior inputs.
For algorithm-level errors (such as a singular inverse), choose `retry` to restart the same operation with new data, `menu` to return to the command prompt, or `quit` to exit.
Type `quit` at any input prompt to exit. EOF also exits cleanly.
