package algorithm;

import static algorithm.MatrixSupport.*;
import core.*;
import numeric.Rational;
import java.io.PrintStream;
import java.util.*;

public final class CRFactorization {
    private CRFactorization() {}

    // Result of A = CR
    public record CRResult(Matrix C, Matrix R) {}

    // Cr factorization: a = c * r
    public static CRResult crFactorization(Matrix A, PrintStream out) {
        Objects.requireNonNull(A);
        Objects.requireNonNull(out);
        out.println("\n=== CR FACTORIZATION ===");
        out.println("Goal: A = C * R");
        out.println("\nOriginal matrix A:");
        printMatrix(A, out);
        // Step 1: Find pivot columns using RREF
        out.println("\nStep 1: Find pivot columns using RREF.");
        Matrix reduced = RREF.rref(A, out);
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
        out.println("\nStep 3: Reduce C^T to identify independent rows of C.");
        Matrix reducedTranspose = RREF.rref(C.transpose(), out);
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
        Matrix CsubInverse = InverseMatrix.inverse(Csub, out);
        Matrix R = MatrixMultiplication.multiplyWithSteps(CsubInverse, Asub, out);
        // Step 6: Verify A = C * R
        out.println("\nStep 6: Verify A = C * R.");
        Matrix reconstructed = MatrixMultiplication.multiplyWithSteps(C, R, out);

        if (!reconstructed.equals(A)) {
            throw new IllegalStateException("CR factorization verification failed.");
        }
        out.println("\nVerification passed: C * R = A.");

        return new CRResult(C, R);
    }
}
