package algorithm;

import core.Matrix;
import numeric.Rational;
import java.io.PrintStream;
import java.util.Objects;
import java.util.ArrayList;
import java.util.List;
import education.EliminationResult;
import education.RowOperationStep;
import education.RowOperationStep.Type;

public final class RREF {
    private RREF() {}

    public static Matrix rref(Matrix matrix) {
        return rref(matrix, null);
    }

    public static Matrix rref(Matrix matrix, PrintStream out) {
        Objects.requireNonNull(matrix);

        return reduce(matrix, matrix.getCols(), -1, out);
    }

    public static EliminationResult explain(Matrix matrix, boolean reduced) {
        Objects.requireNonNull(matrix);
        List<RowOperationStep> steps = new ArrayList<>();
        Matrix result = reduce(matrix, matrix.getCols(), -1, null, reduced, steps);
        return new EliminationResult(result, MatrixSupport.findPivotColumns(result), steps);
    }

    public static Matrix ref(Matrix matrix) {
        Objects.requireNonNull(matrix);
        return reduce(matrix, matrix.getCols(), -1, null, false, null);
    }

    // Internal variant: reduce all entries, but select pivots only in
    // the coefficient columns. For inverse, these are the left n columns.
    static Matrix reduce(Matrix matrix, int pivotLimit, int divider, PrintStream out) {
        return reduce(matrix, pivotLimit, divider, out, true, null);
    }

    private static Matrix reduce(Matrix matrix, int pivotLimit, int divider,
                                 PrintStream out, boolean reduced, List<RowOperationStep> steps) {
        Objects.requireNonNull(matrix);
        int rows = matrix.getRows();
        int cols = matrix.getCols();

        if (pivotLimit < 0 || pivotLimit > cols) {
            throw new IllegalArgumentException("Invalid pivot column limit.");
        }
        Rational[][] data = MatrixSupport.copyData(matrix);
        record(steps, Type.INITIAL, -1, -1, -1, null, data);

        if (out != null) {
            out.println("\n========== RREF ==========");
            out.println("Initial matrix:");
            MatrixSupport.printData(data, divider, out);
        }
        int pivotRow = 0;

        for (int pivotCol = 0; pivotCol < pivotLimit && pivotRow < rows; pivotCol++) {

            // Find pivot
            int selectedRow = pivotRow;

            while (selectedRow < rows && data[selectedRow][pivotCol].isZero()) {
                selectedRow++;
            }
            // No pivot in this column
            if (selectedRow == rows) {
                if (out != null) {
                    out.println("\nColumn " + pivotCol + ": No pivot found. Move to next column.");
                }
                continue;
            }

            // Swap rows
            if (selectedRow != pivotRow) {
                Rational[] temp = data[pivotRow];
                data[pivotRow] = data[selectedRow];
                data[selectedRow] = temp;
                record(steps, Type.SWAP, pivotRow, selectedRow, pivotCol, null, data);

                if (out != null) {
                    out.println("\nSwap R" + pivotRow + " <-> R" + selectedRow);
                    MatrixSupport.printData(data, divider, out);
                }
            }

            // Normalize pivot row
            Rational pivot = data[pivotRow][pivotCol];

            if (!pivot.equals(Rational.of(1))) {
                if (out != null) {
                    out.println("\nR" + pivotRow + " = R" + pivotRow + " / " + pivot);
                }

                for (int j = 0; j < cols; j++) {
                    data[pivotRow][j] = data[pivotRow][j].divide(pivot);
                }
                record(steps, Type.SCALE, pivotRow, -1, pivotCol, pivot.reciprocal(), data);

                if (out != null) {
                    MatrixSupport.printData(data, divider, out);
                }
            }

            // Eliminate other rows
            for (int i = reduced ? 0 : pivotRow + 1; i < rows; i++) {
                if (i == pivotRow) {
                    continue;
                }
                Rational factor = data[i][pivotCol];

                if (factor.isZero()) {
                    continue;
                }

                if (out != null) {
                    out.println("\nR" + i + " = R" + i + " - (" + factor + ")R" + pivotRow);
                }

                for (int j = 0; j < cols; j++) {
                    data[i][j] = data[i][j].subtract(factor.multiply(data[pivotRow][j]));
                }
                record(steps, Type.REPLACE, i, pivotRow, pivotCol, factor.negate(), data);

                if (out != null) {
                    MatrixSupport.printData(data, divider, out);
                }
            }
            pivotRow++;
        }
        Matrix result = new Matrix(data);

        if (out != null) {
            out.println(pivotLimit == cols ? "\n========== FINAL RREF ==========" : "\n========== REDUCED COEFFICIENT BLOCK ==========");
            MatrixSupport.printData(data, divider, out);
        }

        return result;
    }
    private static void record(List<RowOperationStep> steps, Type type, int target,
                               int source, int column, Rational factor, Rational[][] data) {
        if (steps != null) {
            steps.add(new RowOperationStep(steps.size() + 1, type, target, source,
                column, factor, new Matrix(data)));
        }
    }
}
