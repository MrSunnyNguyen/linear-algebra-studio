package spaces;

import core.Matrix;
import core.Vector;
import java.util.*;

public final class Dimension {
    private Dimension() {}

    public static int ofSpan(List<Vector> generators) {
        Objects.requireNonNull(generators);

        return generators.isEmpty() ? 0 : RankNullity.rank(Span.asColumns(generators));
    }

    public static int columnSpace(Matrix A) {
        return RankNullity.rank(A);
    }

    public static int rowSpace(Matrix A) {
        return RankNullity.rank(A);
    }

    public static int nullSpace(Matrix A) {
        return RankNullity.nullity(A);
    }

    public static int leftNullSpace(Matrix A) {
        return A.getRows() - RankNullity.rank(A);
    }
}
