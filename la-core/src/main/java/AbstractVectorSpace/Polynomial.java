package AbstractVectorSpace;

import numeric.Rational;
import java.util.*;

/** Immutable polynomial; coefficients are in ascending order (constant first). */
public final class Polynomial {
    private final Rational[] coefficients;

    public Polynomial(Rational... coefficients) {
        Objects.requireNonNull(coefficients);

        if (coefficients.length == 0) {
            throw new IllegalArgumentException("Supply at least one coefficient.");
        }

        for (Rational c : coefficients) {
            Objects.requireNonNull(c);
        }
        int size = coefficients.length;

        while (size > 1 && coefficients[size - 1].isZero()) {
            size--;
        }
        this.coefficients = Arrays.copyOf(coefficients, size);
    }

    public static Polynomial of(long... values) {
        Objects.requireNonNull(values);
        Rational[] c = new Rational[values.length];

        for (int i = 0; i < c.length; i++) {
            c[i] = Rational.of(values[i]);
        }

        return new Polynomial(c);
    }

    public int degree() {
        return coefficients.length == 1 && coefficients[0].isZero() ? -1 : coefficients.length - 1;
    }

    public Rational coefficient(int exponent) {
        if (exponent < 0) {
            throw new IllegalArgumentException("Negative exponent.");
        }

        return exponent < coefficients.length ? coefficients[exponent] : Rational.of(0);
    }

    public Rational evaluate(Rational x) {
        Objects.requireNonNull(x);
        Rational value = Rational.of(0);

        for (int i = coefficients.length - 1; i >= 0; i--) {
            value = value.multiply(x).add(coefficients[i]);
        }

        return value;
    }

    @Override
    public boolean equals(Object obj) {
        return obj instanceof Polynomial p && Arrays.equals(coefficients, p.coefficients);
    }

    @Override
    public int hashCode() {
        return Arrays.hashCode(coefficients);
    }

    @Override
    public String toString() {
        StringJoiner s = new StringJoiner(" + ");

        for (int i = 0; i < coefficients.length; i++) {
            if (!coefficients[i].isZero()) {
                s.add(i == 0 ? coefficients[i].toString() : "(" + coefficients[i] + ")x" + (i == 1 ? "" : "^" +
                    i));
            }
        }

        return s.length() == 0 ? "0" : s.toString();
    }
}
