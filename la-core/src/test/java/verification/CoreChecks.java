package verification;

import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.math.BigInteger;
import static verification.Checks.*;

final class CoreChecks {
    static void rational() {
        eq("-1/2", new Rational(2, -4).toString());
        eq(Rational.of(0), new Rational(0, -7));
        Rational a = Rational.parse("0.5"), b = Rational.parse("1/3");
        eq(new Rational(5, 6), a.add(b));
        eq(new Rational(1, 6), a.subtract(b));
        eq(new Rational(1, 6), a.multiply(b));
        eq(new Rational(3, 2), a.divide(b));
        eq(new Rational(-1, 2), a.negate());
        eq(a, a.negate().abs());
        eq(Rational.of(2), a.reciprocal());
        eq(new Rational(7, 9), new Rational(49, 81).sqrtExact());
        eq(Rational.of(0), Rational.of(0).sqrtExact());
        throwsType(ArithmeticException.class, () -> Rational.of(2).sqrtExact());
        throwsType(ArithmeticException.class, () -> Rational.of(-1).sqrtExact());
        throwsType(ArithmeticException.class, () -> a.divide(Rational.of(0)));
        throwsType(ArithmeticException.class, () -> new Rational(1, 0));
        throwsType(NumberFormatException.class, () -> Rational.parse("1/2/3"));
        throwsType(ArithmeticException.class, a::intValueExact);
        eq(100, Rational.parse("1e2").intValueExact());
        eq(2L, Rational.of(2).longValueExact());
        yes(a.compareTo(b) > 0);
        eq(a.hashCode(), new Rational(2, 4).hashCode());
        BigInteger n = BigInteger.TEN.pow(400);
        eq(1.0, new Rational(n, n.add(BigInteger.ONE)).doubleValue());
        throwsType(IllegalArgumentException.class, () -> Rational.fromDouble(Double.NaN));
    }

    static void vector() {
        Vector u = Vector.of(1, 2, 3), v = Vector.of(4, 5, 6);
        eq(Vector.of(5, 7, 9), u.add(v));
        eq(Vector.of(-3, -3, -3), u.subtract(v));
        eq(Vector.of(2, 4, 6), u.scale(Rational.of(2)));
        eq(Rational.of(32), u.dot(v));
        eq(Vector.of(-3, 6, -3), u.cross(v));
        eq(Rational.of(0), u.cross(v).dot(u));
        eq(Vector.of(1, 2, 3), u);
        eq(u.hashCode(), Vector.of(1, 2, 3).hashCode());
        Rational[] array = {Rational.of(1)};
        Vector immutable = new Vector(array);
        array[0] = Rational.of(2);
        eq(Vector.of(1), immutable);
        throwsType(IllegalArgumentException.class, () -> u.add(Vector.of(1)));
        throwsType(IllegalArgumentException.class, () -> Vector.of(1, 2).cross(Vector.of(3, 4)));
        throwsType(IllegalArgumentException.class, () -> Vector.of());
    }

    static void matrix() {
        Matrix a = Matrix.of(new long[][] {{1, 2}, {3, 4}}), b = Matrix.of(new long[][] {{2, 0}, {1, 2}});
        eq(Matrix.of(new long[][] {{3, 2}, {4, 6}}), a.add(b));
        eq(Matrix.of(new long[][] {{-1, 2}, {2, 2}}), a.subtract(b));
        eq(Matrix.of(new long[][] {{4, 4}, {10, 8}}), a.multiply(b));
        eq(Vector.of(5, 11), a.multiply(Vector.of(1, 2)));
        eq(Matrix.of(new long[][] {{1, 3}, {2, 4}}), a.transpose());
        eq(a, a.transpose().transpose());
        eq(a, a.multiply(Matrix.identity(2)));
        eq(Matrix.of(new long[][] {{2, 4}, {6, 8}}), a.scale(Rational.of(2)));
        Rational[][] data = {{Rational.of(1)}};
        Matrix m = new Matrix(data);
        data[0][0] = Rational.of(2);
        eq(Matrix.identity(1), m);
        eq(a.hashCode(), Matrix.of(new long[][] {{1, 2}, {3, 4}}).hashCode());
        throwsType(IllegalArgumentException.class, () -> Matrix.of(new long[][] {{1}, {2, 3}}));
        throwsType(IllegalArgumentException.class, () -> a.multiply(Vector.of(1)));
        throwsType(IllegalArgumentException.class, () -> a.add(Matrix.identity(3)));
        throwsType(IllegalArgumentException.class, () -> Matrix.of(new long[][] {{}}));
    }
}
