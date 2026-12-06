package AbstractVectorSpace;

import core.Vector;
import numeric.Rational;
import java.util.*;

/** A space with an ordered coordinate basis. Coordinates must preserve linear operations. */
public interface CoordinateSpace<T> extends VectorSpace<T> {
    Vector coordinates(T value);
    T fromCoordinates(Vector vector);
    default T negate(T value) {
        return scale(Rational.of(-1), value);
    }

    default List<T> standardBasis() {
        List<T> result = new ArrayList<>();

        for (int i = 0; i < dimension(); i++) {
            Rational[] c = new Rational[dimension()];
            Arrays.fill(c, Rational.of(0));
            c[i] = Rational.of(1);
            result.add(fromCoordinates(new Vector(c)));
        }

        return List.copyOf(result);
    }
}
