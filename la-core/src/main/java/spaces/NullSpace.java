package spaces;

import algorithm.RREF;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.util.*;
import java.io.PrintStream;

public final class NullSpace {
    private NullSpace() {}

    // Return a basis of { x : A*x = 0 }. A trivial kernel has an empty basis.
    public static List<Vector> basis(Matrix A) {
        return basis(A, null);
    }

    public static List<Vector> basis(Matrix A, PrintStream out) {
        Objects.requireNonNull(A);
        Matrix reduced = RREF.rref(A, out);
        int cols = A.getCols();
        List<Integer> pivots = new ArrayList<>();
        boolean[] isPivot = new boolean[cols];

        for (int i = 0; i < reduced.getRows(); i++) {
            for (int j = 0; j < cols; j++) {
                if (!reduced.get(i, j).isZero()) {
                    pivots.add(j);
                    isPivot[j] = true;
                    break;
                }
            }
        }

        if (out != null) {
            out.println("Pivot columns (0-based): " + pivots);
        }
        List<Vector> basis = new ArrayList<>();

        for (int free = 0; free < cols; free++) {
            if (isPivot[free]) {
                continue;
            }
            Rational[] components = new Rational[cols];
            Arrays.fill(components, Rational.of(0));
            components[free] = Rational.of(1);
            // Set one free variable to 1 and all other free variables to 0.
            // Each pivot variable is then minus its coefficient in that column.
            for (int row = 0; row < pivots.size(); row++) {
                components[pivots.get(row)] = reduced.get(row, free).negate();
            }
            basis.add(new Vector(components));

            if (out != null) {
                out.println("Set x" + (free + 1) + " = 1 and other free variables = 0.");

                for (int row = 0; row < pivots.size(); row++) {
                    out.println("x" + (pivots.get(row) + 1) + " = -(" + reduced.get(row, free) + ") = " +
                        components[pivots.get(row)]);
                }
                out.println("Basis vector: " + basis.get(basis.size() - 1));
            }
        }

        if (out != null && basis.isEmpty()) {
            out.println("No free variables; kernel is {0}, with empty basis.");
        }

        return List.copyOf(basis);
    }
}
