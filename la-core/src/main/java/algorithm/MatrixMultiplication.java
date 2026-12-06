package algorithm;

import static algorithm.MatrixSupport.*;
import core.Matrix;
import numeric.Rational;
import java.io.PrintStream;
import java.util.Objects;

public final class MatrixMultiplication {
    private MatrixMultiplication() {}

    // Matrix multiplication with steps
    public static Matrix multiplyWithSteps(Matrix A, Matrix B, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(B);
        Objects.requireNonNull(out);

        if (A.getCols() != B.getRows()) {
            throw new IllegalArgumentException("Incompatible matrix dimensions.");
        }
        int rows = A.getRows();
        int cols = B.getCols();
        int common = A.getCols();
        Rational[][] result = new Rational[rows][cols];
        out.println("\n=== MATRIX MULTIPLICATION ===");
        out.println("A (" + rows + "x" + common + ")");
        printMatrix(A, out);
        out.println("B (" + common + "x" + cols + ")");
        printMatrix(B, out);

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                Rational sum = Rational.of(0);
                out.println("\nCalculate result[" + i + "][" + j + "]");

                for (int k = 0; k < common; k++) {
                    Rational a = A.get(i, k);
                    Rational b = B.get(k, j);
                    Rational product = a.multiply(b);
                    out.println("  " + a + " * " + b + " = " + product);
                    sum = sum.add(product);
                }
                result[i][j] = sum;
                out.println("  Sum = " + sum);
            }
        }
        Matrix answer = new Matrix(result);
        out.println("\nFinal result:");
        printMatrix(answer, out);

        return answer;
    }
}
