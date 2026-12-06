package algorithm;

import core.Matrix;
import numeric.Rational;
import java.io.PrintStream;
import java.util.*;

final class MatrixSupport {
    private MatrixSupport() {}

    static Rational[][] copyData(Matrix matrix) {
        Rational[][] result = new Rational[matrix.getRows()][matrix.getCols()];

        for (int i = 0; i < matrix.getRows(); i++) {
            for (int j = 0; j < matrix.getCols(); j++) {
                result[i][j] = matrix.get(i, j);
            }
        }

        return result;
    }

    static void printMatrix(Matrix matrix, PrintStream out) {
        matrix.printMatrix(out);
    }

    static void printData(Rational[][] data, PrintStream out) {
        printData(data, -1, out);
    }

    // A positive divider marks the boundary of an augmented matrix.
    static void printData(Rational[][] data, int divider, PrintStream out) {
        for (Rational[] row : data) {
            out.print("[ ");

            for (int j = 0; j < row.length; j++) {
                if (j == divider) {
                    out.print("|  ");
                }
                out.print(row[j] + "  ");
            }
            out.println("]");
        }
    }

    // Precondition: matrix is already in row echelon form.
    static List<Integer> findPivotColumns(Matrix matrix) {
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

    static Matrix selectRows(Matrix matrix, List<Integer> rowIndices) {
        Rational[][] result = new Rational[rowIndices.size()][matrix.getCols()];

        for (int i = 0; i < rowIndices.size(); i++) {
            for (int j = 0; j < matrix.getCols(); j++) {
                result[i][j] = matrix.get(rowIndices.get(i), j);
            }
        }

        return new Matrix(result);
    }
}
