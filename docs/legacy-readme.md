# Linear Algebra Learning Toolkit

**An educational Java library and interactive command-line application**  
Version 0.1.2 | Java 17 or later | Development prototype

## Project overview

This project brings together two subjects I have been studying at Bellevue College: Java programming and linear algebra. My goal is to turn mathematical concepts from the classroom into a practical software tool that helps students understand how linear algebra calculations work, rather than simply giving them the final answer.

The toolkit allows users to enter their own matrices, vectors, and polynomials, perform calculations, and follow intermediate steps. It uses exact rational arithmetic, so a value such as `1/3` can be preserved as a fraction instead of being rounded to a floating-point approximation.

I also wanted to explore how abstract mathematical ideas can be represented in software. The library therefore supports not only ordinary coordinate vectors but also finite-dimensional polynomial and matrix vector spaces through Java generics.

The current version runs in a terminal. My next goal is to build a web interface that makes the toolkit accessible to my professor and classmates without requiring a local Java installation.

## Quick demo (no installation needed to read)

The following example finds the reduced row echelon form (RREF) of a matrix. The program identifies a pivot, performs row operations, and displays intermediate matrices.

```text
Original matrix:
1 2 3
2 4 6

Subtract twice the first row from the second row:
1 2 3
0 0 0

Final RREF:
1 2 3
0 0 0
```

This is a shortened illustration of the program's output. The complete terminal demonstration is available in [CLI_SAMPLE_OUTPUT.txt](CLI_SAMPLE_OUTPUT.txt), and ready-to-use inputs for all 19 calculation commands are in [CLI_EXAMPLES.md](CLI_EXAMPLES.md).

## What the toolkit can do

| Area | Supported features |
| --- | --- |
| Matrix operations | Addition, subtraction, multiplication, scalar multiplication, transpose, determinant and inverse |
| Vector operations | Addition, subtraction, scaling, dot product and three-dimensional cross product |
| Row reduction and factorization | RREF using Gauss–Jordan elimination; CR factorization for nonzero matrices |
| Linear systems | Solve Ax = b and distinguish unique, infinite and inconsistent systems |
| Least squares | Compute a least-squares solution, fitted vector, residual and squared error |
| Vector spaces | Basis, span, linear independence, dimension, rank, nullity and the four fundamental subspaces |
| Linear transformations | Apply a matrix transformation, compute its kernel and image, and check injectivity and surjectivity |
| Eigenanalysis | Exact rational eigenvalues of 2 × 2 matrices and eigenspace bases for supplied rational eigenvalues of square matrices |
| Abstract vector spaces | Coordinate, polynomial and matrix spaces over the rational numbers; generic basis operations and linear maps |
| Learning interface | Input examples, calculation explanations, readable matrix output and recovery from invalid input |

## How it works

The program separates mathematical computation from the user interface. The core classes represent exact rational numbers, vectors and matrices. The algorithm classes use those objects to perform calculations. Many operations, including finding null spaces and solving linear systems, build on the same row-reduction engine.

The command-line client (`src/cli/Main.java`) reads a command and displays an example of the required input. After the user enters the data, the library calculates the result. `LearningSteps.java` and the algorithms' optional output methods explain the calculation and format the result for the terminal.

```text
User input
    |
    v
Command-line client (Main.java)
    |
    v
Algorithms and vector-space operations
    |
    v
Matrix / Vector / Rational
    |
    v
Results and step-by-step explanations
```

The core mathematical objects are immutable: operations produce new objects rather than changing the original inputs. `Rational` uses Java's `BigInteger` to store and simplify fractions. The design also reuses coordinate representations so that polynomial and matrix spaces can use existing linear algebra algorithms.

## Running the application

### 1. Requirements

- Java Development Kit (JDK) 17 or later. JDK 21 is recommended.
- A terminal (PowerShell, Command Prompt, or a Unix-like shell).
- Visual Studio Code is optional. If using VS Code, install Microsoft's Extension Pack for Java.
- No external libraries or Maven installation are required to run the command-line application.

A JDK is available at <https://adoptium.net/>. To check that Java is installed, run:

```text
java -version
javac -version
```

### 2. Open the project

Download and extract the project ZIP, or download the repository source. Open the extracted project root, which is the folder containing `src/`, `test/` and `pom.xml`. Run the commands below from that folder, not from inside `src/`.

### 3. Compile and launch

**Windows (PowerShell)**

```powershell
$files = Get-ChildItem -Path src -Recurse -Filter *.java |
    ForEach-Object { $_.FullName }
javac --release 17 -encoding UTF-8 -d out $files
java -cp out cli.Main
```

**macOS or Linux (Terminal)**

```bash
mkdir -p out
find src -name '*.java' -print0 | xargs -0 javac --release 17 -encoding UTF-8 -d out
java -cp out cli.Main
```

**Visual Studio Code (alternative)**

Open the project root, allow the Java extensions to finish loading, open `src/cli/Main.java`, and select **Run** above the `main` method. If necessary, use the command palette to select `Java: Configure Java Runtime` and choose the installed JDK. The terminal commands above also work in the VS Code integrated terminal.

### 4. Use the command-line interface

The application starts with:

```text
Linear Algebra Learning Toolkit — exact rational arithmetic
Enter help for commands. Enter quit to exit.
la>
```

Type `help` and press Enter to see the available commands. Type a command such as `add` or `rref` to begin. The application shows an input example before asking for data.

- For a matrix, enter its number of rows and columns on one line, followed by one line per row.
- For a vector, enter its components on one line.
- Separate numbers with spaces. Integers, decimals and fractions such as `2`, `0.25` and `-3/5` are accepted.
- Type only the values requested, not the prompt labels shown in the examples.
- Enter `quit` to exit.

If an entry is invalid, select `retry` to correct that field while keeping the previously accepted data, or `quit` to exit. If the calculation itself is unsupported (for example, the inverse of a singular matrix), `retry` restarts that operation, `menu` returns to the command prompt, and `quit` exits.

## Examples to try

Enter each block line by line after launching the program. The prompt labels are omitted so that the input can be copied directly.

### Example 1 — Matrix addition

```text
add
2 2
1 2
3 4
2 2
2 0
1 2
```

Expected final output:

```text
Result = [[3, 2], [4, 6]]
3 2
4 6
```

### Example 2 — Row reduction

```text
rref
2 3
1 2 3
2 4 6
```

Expected final output:

```text
RREF = [[1, 2, 3], [0, 0, 0]]
1 2 3
0 0 0
```

The terminal also shows the row operations. Row and column indices in some algorithm traces are zero-based, while the input prompts number rows starting at 1.

### Example 3 — Solving a linear system

```text
solve
2 3
1 2 3
2 4 6
1 2
```

Expected key results:

```text
Status: INFINITE
Particular solution: [1, 0, 0]
Homogeneous basis: [[-2, 1, 0], [-3, 0, 1]]
```

The system has infinitely many solutions. Every solution can be written as the particular solution plus a linear combination of the two kernel basis vectors.

### Example 4 — Abstract polynomial space

```text
polynomial
2
1 2 3
0 1 0
2
```

This represents p(x) = 1 + 2x + 3x² and q(x) = x in the space of polynomials of degree at most 2. The program shows coordinate representations, the standard basis, addition, the basis of the span, and evaluates p at x = 2. The expected value is `17`.

## Command reference

| Command | Required input |
| --- | --- |
| `add`, `subtract` | Two matrices of the same shape |
| `multiply` | Two matrices with compatible dimensions |
| `scale` | Matrix, then scalar |
| `transpose`, `rref`, `cr`, `spaces` | One matrix (nonzero for CR) |
| `inverse`, `determinant` | One square matrix (invertible for inverse) |
| `vector` | Two vectors of equal dimension, then a scalar |
| `solve`, `least-squares` | Matrix A, then vector b with one entry per row of A |
| `basis` | Number of generators, then the vectors |
| `span` | Number of generators, then the vectors and target vector |
| `transform` | Matrix A, then vector v with one entry per column of A |
| `eigen` | A 2 × 2 matrix with rational eigenvalues |
| `polynomial` | Maximum degree d, two lists of d+1 coefficients (constant first), then x |
| `matrix-space` | Two matrices of the same shape |
| `help`, `quit` | No additional input |

See [CLI_EXAMPLES.md](CLI_EXAMPLES.md) for individual examples for all 19 calculation commands.

## Source code organization

```text
src/
  numeric/              Exact rational arithmetic
  core/                 Matrix and Vector classes
  algorithm/            Row reduction, inverse, determinant,
                        CR, linear systems and transformations
  spaces/               Basis, span and fundamental subspaces
  eigens/               Eigenvalues and eigenspace bases
  AbstractVectorSpace/  Generic vector spaces and linear maps
  cli/                  Terminal client and learning explanations
test/verification/      Automated verification checks
pom.xml                 Optional Maven and JUnit configuration
```

The best starting points for reading the implementation are `Rational.java`, `Matrix.java`, `RREF.java`, `NullSpace.java`, and `Main.java`. `MatrixAlgorithms.java` is a legacy reference implementation retained as a backup rather than the primary calculation engine.

## Testing and verification

The supplied dependency-free test suite was executed with JDK 21, targeting Java 17. It passed **1,327 assertions across 11 test groups, including 150 reproducible randomly generated matrices**. All 19 calculation commands were also exercised using sample inputs. The checks cover arithmetic, matrix operations, mathematical identities, subspaces, linear maps and input recovery. These results are not a claim of exhaustive correctness or complete code coverage.

Run the included tests on Windows:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\run-checks.ps1
```

On Linux (Bash):

```bash
bash run-checks.sh
```

The expected test summary is:

```text
PASS: 1327 assertions across 11 test groups (including 150 seeded random matrices).
```

The project also includes an optional Maven/JUnit adapter. With Maven installed, run `mvn clean test` for the adapter or `mvn package` to build the executable JAR. The current Maven artifact filename is `target/linear-algebra-0.1.0-SNAPSHOT.jar`, which can be launched using `java -jar target/linear-algebra-0.1.0-SNAPSHOT.jar`. Maven/JUnit and Windows PowerShell execution have not been independently verified in the Linux development environment; the dependency-free Java checks have been run successfully.

See [TEST_REPORT.txt](TEST_REPORT.txt) and [FORMAT_CHECKS.txt](FORMAT_CHECKS.txt) for verification details.

## Current limitations and future development

- The mathematical engine uses rational numbers, not a general real or complex scalar field. The built-in eigenvalue solver supports 2 × 2 matrices with rational eigenvalues only.
- Zero-sized matrices are not represented, and CR factorization of an all-zero matrix is not supported.
- For rank-deficient least-squares problems, the program chooses a solution by setting free variables to zero; it does not guarantee a minimum-norm solution.
- The CLI limits matrix size to 20 × 20, vector input length to 50, and polynomial degree to 30. These are interface limits, not a guarantee of performance for large inputs.
- The project is an educational prototype, not a general-purpose numerical computing library. The web interface, classroom pilot and feedback collection are planned, not completed.

I plan to build an interactive website on top of the existing Java engine, with visual row operations, highlighted pivots, and explanations that students can follow at their own pace. I would like to ask my professor and classmates to try the tool, identify mathematical or usability problems, and help guide further development. The proposed web development plan is in [WEB_ROADMAP.md](WEB_ROADMAP.md).

## Development and assistance

This project is part of my exploration of the relationship between mathematics and computer science. I used AI assistance during implementation, debugging, testing, formatting, and documentation. The project materials describe the current software and its verified behavior, not a claim that every line was written independently.
