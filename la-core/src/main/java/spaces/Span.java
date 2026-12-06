package spaces;

import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.util.*;

public final class Span {
    private Span() {}

    // Every vector is a column. Empty sets are handled by callers because Matrix has no 0-column representation.
    public static Matrix asColumns(List<Vector> vectors) {
        Objects.requireNonNull(vectors);

        if (vectors.isEmpty()) {
            throw new IllegalArgumentException("At least one vector required to build a matrix.");
        }
        int n = vectors.get(0).dimension();
        Rational[][] data = new Rational[n][vectors.size()];

        for (int j = 0; j < vectors.size(); j++) {
            Vector v = Objects.requireNonNull(vectors.get(j));

            if (v.dimension() != n) {
                throw new IllegalArgumentException("Vector dimensions must match.");
            }

            for (int i = 0; i < n; i++) {
                data[i][j] = v.get(i);
            }
        }

        return new Matrix(data);
    }

    public static boolean contains(List<Vector> generators, Vector target) {
        Objects.requireNonNull(generators);
        Objects.requireNonNull(target);

        if (generators.isEmpty()) {
            for (int i = 0; i < target.dimension(); i++) {
                if (!target.get(i).isZero()) {
                    return false;
                }
            }

            return true;
        }
        Matrix A = asColumns(generators);

        if (target.dimension() != A.getRows()) {
            throw new IllegalArgumentException("Vector dimensions must match.");
        }
        List<Vector> augmented = new ArrayList<>(generators);
        augmented.add(target);

        return RankNullity.rank(A) == RankNullity.rank(asColumns(augmented));
    }

    public static boolean spansAmbientSpace(List<Vector> generators, int dimension) {
        if (dimension <= 0) {
            throw new IllegalArgumentException("Ambient dimension must be positive.");
        }
        Objects.requireNonNull(generators);

        if (generators.isEmpty()) {
            return false;
        }
        Matrix A = asColumns(generators);

        if (A.getRows() != dimension) {
            throw new IllegalArgumentException("Vector dimensions must match.");
        }

        return RankNullity.rank(A) == dimension;
    }
}
