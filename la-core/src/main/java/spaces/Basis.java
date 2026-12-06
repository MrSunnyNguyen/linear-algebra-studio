package spaces;

import core.Vector;
import java.util.*;

public final class Basis {
    private Basis() {}

    public static List<Vector> fromGenerators(List<Vector> vectors) {
        Objects.requireNonNull(vectors);

        return vectors.isEmpty() ? List.of() : ColumnSpace.basis(Span.asColumns(vectors));
    }

    public static boolean isIndependent(List<Vector> vectors) {
        Objects.requireNonNull(vectors);

        return vectors.isEmpty() || RankNullity.rank(Span.asColumns(vectors)) == vectors.size();
    }

    public static boolean isBasisOfAmbientSpace(List<Vector> vectors, int dimension) {
        return Span.spansAmbientSpace(vectors, dimension) && isIndependent(vectors);
    }

    public static boolean isBasisOfSpan(List<Vector> candidates, List<Vector> generators) {
        Objects.requireNonNull(candidates);
        Objects.requireNonNull(generators);

        if (!candidates.isEmpty() && !generators.isEmpty() && Span.asColumns(candidates).getRows() != Span.asColumns(generators).getRows()) {
            throw new IllegalArgumentException("Vector dimensions must match.");
        }
        // Validate both sets even when one is empty.
        if (!generators.isEmpty()) {
            Span.asColumns(generators);
        }

        if (!isIndependent(candidates)) {
            return false;
        }

        for (Vector v : candidates) {
            if (!Span.contains(generators, v)) {
                return false;
            }
        }

        for (Vector v : generators) {
            if (!Span.contains(candidates, v)) {
                return false;
            }
        }

        return true;
    }
}
