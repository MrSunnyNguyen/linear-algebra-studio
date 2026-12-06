package spaces;

import algorithm.RREF;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.util.*;

public final class ColumnSpace {
    private ColumnSpace() {}

    public static List<Integer> pivotColumns(Matrix A) {
        Matrix r = RREF.rref(A);
        List<Integer> pivots = new ArrayList<>();

        for (int i = 0; i < r.getRows(); i++) {
            for (int j = 0; j < r.getCols(); j++) {
                if (!r.get(i, j).isZero()) {
                    pivots.add(j);
                    break;
                }
            }
        }

        return List.copyOf(pivots);
    }

    public static List<Vector> basis(Matrix A) {
        List<Vector> result = new ArrayList<>();
        // Pivot positions come from RREF, but basis vectors come from A.
        for (int j : pivotColumns(A)) {
            Rational[] column = new Rational[A.getRows()];

            for (int i = 0; i < column.length; i++) {
                column[i] = A.get(i, j);
            }
            result.add(new Vector(column));
        }

        return List.copyOf(result);
    }
}
