package AbstractVectorSpace;

import core.Vector;
import spaces.*;
import java.util.*;

/** Reuses the coordinate engine rather than duplicating row reduction. */
public final class AbstractBasis {
    private AbstractBasis() {}

    private static <T> List<Vector> coordinates(CoordinateSpace<T> space, List<T> values) {
        Objects.requireNonNull(space);
        Objects.requireNonNull(values);

        return values.stream().map(space::coordinates).toList();
    }

    public static <T> boolean isIndependent(CoordinateSpace<T> space, List<T> values) {
        return Basis.isIndependent(coordinates(space, values));
    }

    public static <T> boolean isBasis(CoordinateSpace<T> space, List<T> values) {
        return Basis.isBasisOfAmbientSpace(coordinates(space, values), space.dimension());
    }

    public static <T> List<T> fromGenerators(CoordinateSpace<T> space, List<T> values) {
        return Basis.fromGenerators(coordinates(space, values)).stream().map(space::fromCoordinates).toList();
    }

    public static <T> int dimensionOfSpan(CoordinateSpace<T> space, List<T> values) {
        return Dimension.ofSpan(coordinates(space, values));
    }

    public static <T> boolean contains(CoordinateSpace<T> space, List<T> generators, T target) {
        return Span.contains(coordinates(space, generators), space.coordinates(target));
    }
}
