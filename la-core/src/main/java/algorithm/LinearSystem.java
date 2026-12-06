package algorithm;

import core.Matrix;
import core.Vector;
import numeric.Rational;
import spaces.NullSpace;
import java.io.PrintStream;
import java.util.*;

public final class LinearSystem {
    private LinearSystem() {}

    public enum Status {
        UNIQUE, INFINITE, INCONSISTENT
    }

    // x = particular + any linear combination of homogeneousBasis (when consistent).
    public record Result(Status status, Optional<Vector> particular, List<Vector> homogeneousBasis, Matrix reduced) {
        public Result {
            homogeneousBasis = List.copyOf(homogeneousBasis);
        }
    }

    public static Result solve(Matrix A, Vector b) {
        return solve(A, b, null);
    }

    public static Result solve(Matrix A, Vector b, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(b);

        if (A.getRows() != b.dimension()) {
            throw new IllegalArgumentException("Right-hand side must match row count.");
        }
        int m = A.getRows(), n = A.getCols();
        Rational[][] aug = new Rational[m][n + 1];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                aug[i][j] = A.get(i, j);
            }
            aug[i][n] = b.get(i);
        }
        Matrix r = RREF.reduce(new Matrix(aug), n, n, out);
        Rational[] x = new Rational[n];
        Arrays.fill(x, Rational.of(0));
        List<Vector> kernel = NullSpace.basis(A);

        for (int i = 0; i < m; i++) {
            int pivot = 0;

            while (pivot < n && r.get(i, pivot).isZero()) {
                pivot++;
            }

            if (pivot == n) {
                if (!r.get(i, n).isZero()) {
                    if (out != null) {
                        out.println("Contradiction: 0 = " + r.get(i, n));
                    }
                    // Preserve the original Result.reduced() contract: full augmented RREF.
                    return new Result(Status.INCONSISTENT, Optional.empty(), kernel, RREF.rref(r));
                }
            } else {
                x[pivot] = r.get(i, n);

                if (out != null) {
                    out.println("With free variables zero: x" + (pivot + 1) + " = " + x[pivot]);
                }
            }
        }

        if (out != null) {
            out.println("General solution = particular + linear combination of kernel basis " + kernel);
        }

        return new Result(kernel.isEmpty() ? Status.UNIQUE : Status.INFINITE, Optional.of(new Vector(x)),
            kernel, r);
    }
}
