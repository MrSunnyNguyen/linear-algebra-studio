package AbstractVectorSpace;

import core.Vector;
import numeric.Rational;
import java.util.*;

public final class RationalVectorSpace implements CoordinateSpace<Vector> {
    private final int n;

    public RationalVectorSpace(int n) {
        if (n <= 0) {
            throw new IllegalArgumentException("Dimension must be positive.");
        }
        this.n = n;
    }

    public int dimension() {
        return n;
    }

    public boolean contains(Vector v) {
        return v != null && v.dimension() == n;
    }

    public Vector coordinates(Vector v) {
        if (!contains(v)) {
            throw new IllegalArgumentException("Vector outside space.");
        }

        return v;
    }

    public Vector fromCoordinates(Vector v) {
        return coordinates(v);
    }

    public Vector zero() {
        return Vector.of(new long[n]);
    }

    public Vector add(Vector a, Vector b) {
        return coordinates(a).add(coordinates(b));
    }

    public Vector scale(Rational scalar, Vector v) {
        return coordinates(v).scale(scalar);
    }
}
