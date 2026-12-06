package AbstractVectorSpace;

import numeric.Rational;
import java.util.*;

/** A finite-dimensional vector space over Q. Implementations validate membership. */
public interface VectorSpace<T> {
    int dimension();
    T zero();
    T add(T a, T b);
    T scale(Rational scalar, T value);
    T negate(T value);
    boolean contains(T value);
}
