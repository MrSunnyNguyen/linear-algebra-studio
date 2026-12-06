package AbstractVectorSpace;

import core.Vector;
import numeric.Rational;

/** P_d(Q): polynomials of degree at most d. Standard basis 1,x,...,x^d. */
public final class PolynomialSpace implements CoordinateSpace<Polynomial> {
    private final int maxDegree;

    public PolynomialSpace(int maxDegree) {
        if (maxDegree < 0 || maxDegree == Integer.MAX_VALUE) {
            throw new IllegalArgumentException("Invalid degree.");
        }
        this.maxDegree = maxDegree;
    }

    public int dimension() {
        return maxDegree + 1;
    }

    public boolean contains(Polynomial p) {
        return p != null && p.degree() <= maxDegree;
    }

    public Vector coordinates(Polynomial p) {
        if (!contains(p)) {
            throw new IllegalArgumentException("Polynomial outside space.");
        }
        Rational[] data = new Rational[dimension()];

        for (int i = 0; i < data.length; i++) {
            data[i] = p.coefficient(i);
        }

        return new Vector(data);
    }

    public Polynomial fromCoordinates(Vector v) {
        if (v == null || v.dimension() != dimension()) {
            throw new IllegalArgumentException("Wrong coordinate dimension.");
        }
        Rational[] data = new Rational[dimension()];

        for (int i = 0; i < data.length; i++) {
            data[i] = v.get(i);
        }

        return new Polynomial(data);
    }

    public Polynomial zero() {
        return Polynomial.of(0);
    }

    public Polynomial add(Polynomial a, Polynomial b) {
        return fromCoordinates(coordinates(a).add(coordinates(b)));
    }

    public Polynomial scale(Rational scalar, Polynomial value) {
        return fromCoordinates(coordinates(value).scale(scalar));
    }
}
