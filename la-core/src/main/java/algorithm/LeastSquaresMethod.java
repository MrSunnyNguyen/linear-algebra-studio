package algorithm;

import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.io.PrintStream;
import java.util.*;

public final class LeastSquaresMethod {
    private LeastSquaresMethod() {}

    public record Result(Vector solution, Vector fitted, Vector residual, Rational squaredError, List<Vector> homogeneousBasis) {
        public Result {
            homogeneousBasis = List.copyOf(homogeneousBasis);
        }
        public boolean isUnique() {
            return homogeneousBasis.isEmpty();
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
        Matrix t = A.transpose();
        Matrix normal = t.multiply(A);
        Vector rhs = t.multiply(b);

        if (out != null) {
            out.println("Normal equations: (A^T A)x = A^T b");
            normal.printMatrix(out);
            out.println("Right-hand side: " + rhs);
        }
        LinearSystem.Result solved = LinearSystem.solve(normal, rhs, out);
        // Rank-deficient: free variables set to zero; not necessarily minimum norm.
        Vector x = solved.particular().orElseThrow(() -> new IllegalStateException("Normal equations must be consistent."));
        Vector fitted = A.multiply(x), residual = b.subtract(fitted);

        return new Result(x, fitted, residual, residual.dot(residual), solved.homogeneousBasis());
    }
}
