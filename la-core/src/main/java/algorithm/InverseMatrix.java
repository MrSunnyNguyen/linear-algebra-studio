package algorithm;

import java.io.PrintStream;
import java.util.Objects;
import core.Matrix;
import numeric.Rational;

public final class InverseMatrix {
    private InverseMatrix() {}

    public static Matrix inverse(Matrix A, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(out);

        if (A.getRows() != A.getCols()) {
            throw new IllegalArgumentException("Inverse requires a square matrix.");
        }

        int n = A.getRows();
        Rational[][] augmented = new Rational[n][2 * n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                augmented[i][j] = A.get(i, j);
                augmented[i][n + j] = Rational.of(i == j ? 1 : 0);
            }
        }

        out.println("\n=== INVERSE MATRIX ===");
        out.println("Start with [A | I]:");
        Matrix reduced = RREF.reduce(new Matrix(augmented), n, n, out);
        // A is invertible exactly when the left block reduces to I.
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (!reduced.get(i, j).equals(Rational.of(i == j ? 1 : 0))) {
                    throw new ArithmeticException("Matrix is singular. Inverse does not exist.");
                }
            }
        }

        Rational[][] inverseData = new Rational[n][n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                inverseData[i][j] = reduced.get(i, n + j);
            }
        }
        Matrix answer = new Matrix(inverseData);
        out.println("\nFinal inverse:");
        MatrixSupport.printMatrix(answer, out);

        return answer;
    }
}
