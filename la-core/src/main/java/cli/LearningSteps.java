package cli;

import algorithm.*;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import spaces.*;
import java.io.PrintStream;
import java.util.List;

// Presentation helpers. Calculations still use the library's public API.
final class LearningSteps {
    private LearningSteps() {}

    static void example(String command, PrintStream out) {
        String a = "A rows cols: 2 2\nRow 1: 1 2\nRow 2: 3 4";
        String b = "B rows cols: 2 2\nRow 1: 2 0\nRow 2: 1 2";
        String rectangular = "A rows cols: 2 3\nRow 1: 1 2 3\nRow 2: 2 4 6";
        String input = switch (command) {
            case "add", "subtract", "multiply", "matrix-space" -> a + "\n" + b;
            case "scale" -> a + "\nScalar: 1/2";
            case "transpose", "rref", "cr", "spaces" -> rectangular;
            case "inverse", "determinant" -> a;
            case "eigen" -> "A (2x2 rational eigenvalues) rows cols: 2 2\nRow 1: 2 1\nRow 2: 0 3";
            case "solve" -> rectangular + "\nb (space-separated numbers): 1 2";
            case "least-squares" ->
                "A rows cols: 3 2\nRow 1: 1 0\nRow 2: 1 1\nRow 3: 1 2\nb (space-separated numbers): 1 2 2";
            case "transform" -> rectangular + "\nv (space-separated numbers): 1 0 1";
            case "vector" ->
                "u (space-separated numbers): 1 2 3\nv (space-separated numbers): 4 5 6\nScalar: 2";
            case "basis" ->
                "Number of generators: 3\n"
                        + "v1 (space-separated numbers): 1 0\n"
                        + "v2 (space-separated numbers): 0 1\n"
                        + "v3 (space-separated numbers): 1 1";
            case "span" ->
                "Number of generators: 2\n"
                        + "v1 (space-separated numbers): 1 0\n"
                        + "v2 (space-separated numbers): 0 1\n"
                        + "target (space-separated numbers): 2 3";
            case "polynomial" ->
                "Maximum degree: 2\n"
                        + "p (constant first; exactly 3 coefficients) (space-separated numbers): 1 2 3\n"
                        + "q (constant first) (space-separated numbers): 0 1 0\n"
                        + "Evaluate p at x = 2";
            default -> null;
        };

        if (input != null) {
            out.println("\nExample input for " + command + " (one line per prompt):");
            out.println(input);
            out.println("Use spaces between entries. Fractions and decimals are accepted.\n");
        }
    }

    static void result(String name, Matrix a, PrintStream out) {
        out.println("\n" + name + " = " + a);

        for (int i = 0; i < a.getRows(); i++) {
            for (int j = 0; j < a.getCols(); j++) {
                if (j > 0) {
                    out.print(" ");
                }
                out.print(a.get(i, j));
            }
            out.println();
        }
    }

    static void elementwise(Matrix a, Matrix b, boolean subtract, PrintStream out) {
        Matrix c = subtract ? a.subtract(b) : a.add(b);
        out.println("Combine corresponding entries:");

        for (int i = 0; i < c.getRows(); i++) {
            for (int j = 0; j < c.getCols(); j++) {
                out.printf("C[%d,%d] = %s %s %s = %s%n", i + 1, j + 1, a.get(i, j), subtract ? "-" : "+", b.get(i,
                    j), c.get(i, j));
            }
        }
        result("Result", c, out);
    }

    static void scale(Matrix a, Rational k, PrintStream out) {
        Matrix c = a.scale(k);

        for (int i = 0; i < c.getRows(); i++) {
            for (int j = 0; j < c.getCols(); j++) {
                out.printf("C[%d,%d] = %s * %s = %s%n", i + 1, j + 1, k, a.get(i, j), c.get(i, j));
            }
        }
        result("Result", c, out);
    }

    static void transpose(Matrix a, PrintStream out) {
        Matrix c = a.transpose();

        for (int i = 0; i < a.getRows(); i++) {
            for (int j = 0; j < a.getCols(); j++) {
                out.printf("A[%d,%d] -> T[%d,%d] = %s%n", i + 1, j + 1, j + 1, i + 1, a.get(i, j));
            }
        }
        result("Transpose", c, out);
    }

    static void vectors(Vector a, Vector b, Rational k, PrintStream out) {
        Vector sum = a.add(b);
        Vector diff = a.subtract(b);
        Vector scaled = a.scale(k);

        for (int i = 0; i < a.dimension(); i++) {
            out.printf("Component %d: %s + %s = %s; %s - %s = %s; %s * %s = %s%n", i + 1, a.get(i), b.get(i),
                sum.get(i), a.get(i), b.get(i), diff.get(i), k, a.get(i), scaled.get(i));
            out.printf("Dot term %d: %s * %s = %s%n", i + 1, a.get(i), b.get(i), a.get(i).multiply(b.get(i)));
        }
        out.println("u+v = " + sum + "\nu-v = " + diff + "\nu dot v = " + a.dot(b) + "\nscaled u = " + scaled);

        if (a.dimension() == 3) {
            Vector cross = a.cross(b);

            for (int i = 0; i < 3; i++) {
                int j = (i + 1) % 3;
                int l = (i + 2) % 3;
                out.printf("Cross component %d: %s * %s - %s * %s = %s%n", i + 1, a.get(j), b.get(l), a.get(l),
                    b.get(j), cross.get(i));
            }
            out.println("u cross v = " + cross);
        }
    }

    static void spaces(Matrix a, PrintStream out) {
        out.println("Step 1: Reduce A and identify pivot columns.");
        result("RREF", RREF.rref(a, out), out);
        out.println("Step 2: Select pivot columns from ORIGINAL A for column space.");
        out.println("Step 3: Find independent original rows using pivot columns of A^T.");
        Matrix t = a.transpose();
        result("A^T", t, out);
        RREF.rref(t, out);
        out.println("Original row indices (0-based): " + ColumnSpace.pivotColumns(t));
        out.println("Step 4: Solve Ax=0 using free variables.");
        NullSpace.basis(a, out);
        out.println("Step 5: Solve A^T y=0 using free variables.");
        NullSpace.basis(t, out);
        int r = RankNullity.rank(a);
        out.printf("Step 6: rank=%d; nullity=%d-%d=%d; left nullity=%d-%d=%d%n", r, a.getCols(), r, a.getCols() - r,
            a.getRows(), r, a.getRows() - r);
    }

    static void basis(List<Vector> g, PrintStream out) {
        if (g.isEmpty()) {
            out.println("Empty set: independent, span={0}, dimension=0.");
            return;
        }
        Matrix a = Span.asColumns(g);
        result("Generators as columns", a, out);
        RREF.rref(a, out);
        out.println("Select original columns at pivots: " + ColumnSpace.pivotColumns(a));
        out.println("Independent iff rank equals generator count: " + RankNullity.rank(a) + " vs " + g.size());
    }

    static void span(List<Vector> g, Vector target, PrintStream out) {
        boolean contains = Span.contains(g, target);

        if (g.isEmpty()) {
            out.println("Empty span contains only the zero vector.");
        } else {
            Matrix a = Span.asColumns(g);
            out.println("Solve Ac=target for coefficients c.");
            var r = LinearSystem.solve(a, target, out);
            r.particular().ifPresent(c -> out.println("Coefficients: " + c));
        }
        out.println("Contains target: " + contains);
    }

    static void transform(LinearTransformation t, Vector v, PrintStream out) {
        Vector result = t.apply(v);
        Matrix a = t.matrix();

        for (int i = 0; i < a.getRows(); i++) {
            out.print("Output component " + (i + 1) + ": ");

            for (int j = 0; j < a.getCols(); j++) {
                if (j > 0) {
                    out.print(" + ");
                }
                out.print("(" + a.get(i, j) + " * " + v.get(j) + ")");
            }
            out.println(" = " + result.get(i));
        }
        out.println("T(v) = " + result);
        out.println("Kernel calculation:");
        NullSpace.basis(a, out);
        out.println("Image: original pivot columns " + ColumnSpace.pivotColumns(a));
        out.println("Injective iff nullity = 0; surjective iff rank = codomain dimension.");
        out.println("Rank: " + t.rank() + "; nullity: " + t.nullity() + "; codomain dimension: " + t.codomainDimension());
    }

    static void leastSquares(Matrix a, Vector b, PrintStream out) {
        result("A^T", a.transpose(), out);
        var r = LeastSquaresMethod.solve(a, b, out);
        result("A^T A", a.transpose().multiply(a), out);
        out.println("Solution: " + r.solution());
        out.println("Fitted = Ax: " + r.fitted());
        out.println("Residual = b - Ax: " + r.residual());
        out.println("Squared error = residual dot residual: " + r.squaredError());
        out.println("Orthogonality check A^T residual = " + a.transpose().multiply(r.residual()));

        if (!r.isUnique()) {
            out.println("Multiple minimizers; selected free variables zero, not necessarily minimum norm.");
        }
    }
}
