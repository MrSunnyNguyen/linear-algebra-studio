package algorithm;

import core.Matrix;
import numeric.Rational;
import java.io.PrintStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public final class MatrixAlgorithms {
    private MatrixAlgorithms() {}

    // Result of A = CR
    public record CRResult(Matrix C, Matrix R) {}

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

    // Inverse matrix with gauss-jordan elimination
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
            }

            for (int j = 0; j < n; j++) {
                augmented[i][n + j] = (i == j) ? Rational.of(1) : Rational.of(0);
            }
        }

        out.println("\n=== INVERSE MATRIX ===");
        out.println("Start with [A | I]:");
        printAugmented(augmented, out);

        for (int col = 0; col < n; col++) {
            // Find a nonzero pivot
            int pivotRow = col;

            while (pivotRow < n && augmented[pivotRow][col].isZero()) {
                pivotRow++;
            }

            if (pivotRow == n) {
                throw new ArithmeticException("Matrix is singular. Inverse does not exist.");
            }
            // Swap rows if necessary
            if (pivotRow != col) {
                Rational[] temp = augmented[col];

                augmented[col] = augmented[pivotRow];

                augmented[pivotRow] = temp;

                out.println("\nSwap R" + col + " and R" + pivotRow);
                printAugmented(augmented, out);
            }
            // Normalize pivot row
            Rational pivot = augmented[col][col];

            out.println("\nDivide R" + col + " by " + pivot);

            for (int j = 0; j < 2 * n; j++) {
                augmented[col][j] = augmented[col][j].divide(pivot);
            }

            printAugmented(augmented, out);
            // Eliminate other entries in pivot column
            for (int i = 0; i < n; i++) {
                if (i == col) {
                    continue;
                }

                Rational factor = augmented[i][col];

                if (factor.isZero()) {
                    continue;
                }

                out.println("\nR" + i + " = R" + i + " - (" + factor + ")R" + col);

                for (int j = 0; j < 2 * n; j++) {
                    augmented[i][j] = augmented[i][j].subtract(factor.multiply(augmented[col][j]));
                }

                printAugmented(augmented, out);
            }
        }
        // Extract inverse from the right side
        Rational[][] inverseData = new Rational[n][n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                inverseData[i][j] = augmented[i][n + j];
            }
        }

        Matrix answer = new Matrix(inverseData);

        out.println("\nFinal inverse:");
        printMatrix(answer, out);

        return answer;
    }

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

    // Cr factorization: a = c * r
    public static CRResult crFactorization(Matrix A, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(out);
        out.println("\n=== CR FACTORIZATION ===");
        out.println("Goal: A = C * R");
        out.println("\nOriginal matrix A:");
        printMatrix(A, out);
        // Step 1: Find pivot columns using RREF
        Matrix reduced = RREF.rref(A);

        out.println("\nStep 1: Find pivot columns using RREF.");
        printMatrix(reduced, out);

        List<Integer> pivotColumns = findPivotColumns(reduced);

        int rank = pivotColumns.size();

        out.println("\nPivot columns (0-based): " + pivotColumns);
        out.println("Rank = " + rank);
        // Current Matrix class does not support zero-column matrices.
        if (rank == 0) {
            throw new UnsupportedOperationException("CR factorization of a zero matrix requires " +
                "support for zero-column matrices.");
        }
        // Step 2: Build C from original pivot columns
        Rational[][] cData = new Rational[A.getRows()][rank];

        for (int i = 0; i < A.getRows(); i++) {
            for (int j = 0; j < rank; j++) {
                cData[i][j] = A.get(i, pivotColumns.get(j));
            }
        }

        Matrix C = new Matrix(cData);

        out.println("\nStep 2: Build C using original pivot columns.");
        printMatrix(C, out);
        // Step 3: Find independent rows of C
        // Pivot columns of C^T correspond to independent rows of C.
        Matrix reducedTranspose = RREF.rref(C.transpose());

        List<Integer> pivotRows = findPivotColumns(reducedTranspose);

        if (pivotRows.size() != rank) {
            throw new IllegalStateException("Could not find enough independent rows.");
        }

        out.println("\nStep 3: Find independent rows of C.");
        out.println("Independent row indices (0-based): " + pivotRows);
        // Step 4: Build square submatrices
        Matrix Csub = selectRows(C, pivotRows);

        Matrix Asub = selectRows(A, pivotRows);

        out.println("\nC_sub:");
        printMatrix(Csub, out);
        out.println("\nA_sub:");
        printMatrix(Asub, out);
        // Step 5: R = inverse(C_sub) * A_sub
        out.println("\nStep 5: Calculate R = inverse(C_sub) * A_sub.");

        Matrix CsubInverse = inverse(Csub, out);

        Matrix R = multiplyWithSteps(CsubInverse, Asub, out);
        // Step 6: Verify A = C * R
        out.println("\nStep 6: Verify A = C * R.");

        Matrix reconstructed = multiplyWithSteps(C, R, out);

        if (!reconstructed.equals(A)) {
            throw new IllegalStateException("CR factorization verification failed.");
        }

        out.println("\nVerification passed: C * R = A.");

        return new CRResult(C, R);
    }

    // Helper methods
    private static List<Integer> findPivotColumns(Matrix matrix) {
        List<Integer> pivots = new ArrayList<>();

        for (int i = 0; i < matrix.getRows(); i++) {
            for (int j = 0; j < matrix.getCols(); j++) {
                if (!matrix.get(i, j).isZero()) {
                    pivots.add(j);

                    break;
                }
            }
        }

        return pivots;
    }

    private static Matrix selectRows(Matrix matrix, List<Integer> rowIndices) {
        Rational[][] result = new Rational[rowIndices.size()][matrix.getCols()];

        for (int i = 0; i < rowIndices.size(); i++) {
            int sourceRow = rowIndices.get(i);

            for (int j = 0; j < matrix.getCols(); j++) {
                result[i][j] = matrix.get(sourceRow, j);
            }
        }

        return new Matrix(result);
    }

    private static Rational[][] copyData(Matrix matrix) {
        Rational[][] result = new Rational[matrix.getRows()][matrix.getCols()];

        for (int i = 0; i < matrix.getRows(); i++) {
            for (int j = 0; j < matrix.getCols(); j++) {
                result[i][j] = matrix.get(i, j);
            }
        }

        return result;
    }

    private static void printMatrix(Matrix matrix, PrintStream out) {
        printData(copyData(matrix), out);
    }

    private static void printData(Rational[][] data, PrintStream out) {
        for (Rational[] row : data) {
            out.print("[ ");

            for (Rational value : row) {
                out.print(value + "  ");
            }

            out.println("]");
        }
    }

    private static void printAugmented(Rational[][] data, PrintStream out) {
        int n = data[0].length / 2;

        for (Rational[] row : data) {
            out.print("[ ");

            for (int j = 0; j < row.length; j++) {
                if (j == n) {
                    out.print("|  ");
                }

                out.print(row[j] + "  ");
            }

            out.println("]");
        }
    }
}
