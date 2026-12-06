package algorithm;

import static algorithm.MatrixSupport.*;
import java.io.PrintStream;
import java.util.Objects;
import core.Matrix;
import numeric.Rational;

public class Determinants {
    // Determinant with gaussian elimination
    public static Rational determinant(Matrix A, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(out);

        if (A.getRows() != A.getCols()) {
            throw new IllegalArgumentException("Determinant requires a square matrix.");
        }
        int n = A.getRows();
        Rational[][] data = copyData(A);
        Rational det = Rational.of(1);
        int sign = 1;
        out.println("\n=== DETERMINANT ===");
        printMatrix(A, out);

        for (int col = 0; col < n; col++) {
            // Find pivot
            int pivotRow = col;

            while (pivotRow < n && data[pivotRow][col].isZero()) {
                pivotRow++;
            }
            // Entire pivot column is zero
            if (pivotRow == n) {
                out.println("\nNo pivot found. Determinant = 0.");

                return Rational.of(0);
            }
            // Row swap changes determinant sign
            if (pivotRow != col) {
                Rational[] temp = data[col];
                data[col] = data[pivotRow];
                data[pivotRow] = temp;
                sign *= -1;
                out.println("\nSwap R" + col + " and R" + pivotRow + ". Sign changes.");
                printData(data, out);
            }
            Rational pivot = data[col][col];
            det = det.multiply(pivot);
            out.println("\nPivot = " + pivot);
            out.println("Current pivot product = " + det);
            // Eliminate entries below pivot
            for (int i = col + 1; i < n; i++) {
                if (data[i][col].isZero()) {
                    continue;
                }
                Rational factor = data[i][col].divide(pivot);
                out.println("\nR" + i + " = R" + i + " - (" + factor + ")R" + col);

                for (int j = col; j < n; j++) {
                    data[i][j] = data[i][j].subtract(factor.multiply(data[col][j]));
                }
                printData(data, out);
            }
        }

        if (sign == -1) {
            det = det.negate();
        }
        out.println("\nFinal determinant = " + det);

        return det;
    }
}
