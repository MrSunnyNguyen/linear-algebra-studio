package verification;

import AbstractVectorSpace.*;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.util.*;
import static verification.Checks.*;

final class AbstractChecks {
    static void spaces() {
        var p = new PolynomialSpace(2);
        Polynomial a = Polynomial.of(1, 2, 3), b = Polynomial.of(3, 0, -3);
        eq(3, p.dimension());
        eq(Polynomial.of(4, 2), p.add(a, b));
        eq(Polynomial.of(0), p.add(a, p.negate(a)));
        eq(a, p.fromCoordinates(p.coordinates(a)));
        eq(Vector.of(1, 2, 3), p.coordinates(a));
        eq(Polynomial.of(2, 4, 6), p.scale(Rational.of(2), a));
        eq(Rational.of(17), a.evaluate(Rational.of(2)));
        eq(-1, p.zero().degree());
        eq(Polynomial.of(1), Polynomial.of(1, 0, 0));
        yes(AbstractBasis.isBasis(p, p.standardBasis()));
        eq(2, AbstractBasis.dimensionOfSpan(p, List.of(a, b, a)));
        yes(AbstractBasis.contains(p, List.of(a, b), p.add(a, b)));
        yes(!p.contains(Polynomial.of(1, 2, 3, 4)));
        throwsType(IllegalArgumentException.class, () -> p.coordinates(Polynomial.of(1, 2, 3, 4)));
        var m = new MatrixSpace(2, 3);
        Matrix A = Matrix.of(new long[][] {{1, 2, 3}, {4, 5, 6}});
        eq(6, m.dimension());
        eq(Vector.of(1, 2, 3, 4, 5, 6), m.coordinates(A));
        eq(A, m.fromCoordinates(m.coordinates(A)));
        eq(m.zero(), m.add(A, m.negate(A)));
        yes(AbstractBasis.isBasis(m, m.standardBasis()));
        yes(!m.contains(Matrix.identity(2)));
        throwsType(IllegalArgumentException.class, () -> m.coordinates(Matrix.identity(2)));
        var v = new RationalVectorSpace(2);
        eq(Vector.of(0, 0), v.zero());
        yes(AbstractBasis.isBasis(v, v.standardBasis()));
        eq(Vector.of(3, 4), v.add(Vector.of(1, 2), Vector.of(2, 2)));
        eq(Vector.of(-2, -4), v.scale(Rational.of(-2), Vector.of(1, 2)));
        throwsType(IllegalArgumentException.class, () -> v.coordinates(Vector.of(1)));
    }

    static void maps() {
        PolynomialSpace p2 = new PolynomialSpace(2), p1 = new PolynomialSpace(1);
        var derivative = new AbstractLinearMap<>(p2, p1, Matrix.of(new long[][] {{0, 1, 0}, {0, 0, 2}}));
        eq(Polynomial.of(2, 6), derivative.apply(Polynomial.of(1, 2, 3)));
        eq(List.of(Polynomial.of(1)), derivative.kernelBasis());
        eq(2, derivative.rank());
        eq(1, derivative.nullity());
        yes(derivative.isSurjective());
        yes(!derivative.isInjective());
        eq(2, derivative.imageBasis().size());
        Polynomial a = Polynomial.of(1, 2, 3), b = Polynomial.of(2, 3, 4);
        eq(p1.add(derivative.apply(a), derivative.apply(b)), derivative.apply(p2.add(a, b)));
        eq(p1.scale(Rational.of(3), derivative.apply(a)), derivative.apply(p2.scale(Rational.of(3), a)));
        throwsType(IllegalArgumentException.class, () -> new AbstractLinearMap<>(p2, p1, Matrix.identity(2)));
    }
}
