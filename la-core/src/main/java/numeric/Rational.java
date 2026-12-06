package numeric;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.math.MathContext;
import java.util.Objects;

public final class Rational implements Comparable<Rational> {
    private final BigInteger numerator;
    private final BigInteger denominator;
    // Constructor
    public Rational(BigInteger numerator, BigInteger denominator) {
        Objects.requireNonNull(numerator, "Numerator cannot be null.");
        Objects.requireNonNull(denominator, "Denominator cannot be null.");

        if (denominator.equals(BigInteger.ZERO)) {
            throw new ArithmeticException("Denominator cannot be zero.");
        }
        // Keep denominator positive.
        if (denominator.signum() < 0) {
            numerator = numerator.negate();
            denominator = denominator.negate();
        }
        // Normalize using GCD.
        BigInteger gcd = numerator.gcd(denominator);

        this.numerator = numerator.divide(gcd);
        this.denominator = denominator.divide(gcd);
    }

    public Rational(long numerator, long denominator) {
        this(BigInteger.valueOf(numerator), BigInteger.valueOf(denominator));
    }

    // Factory methods
    public static Rational of(long value) {
        return new Rational(BigInteger.valueOf(value), BigInteger.ONE);
    }

    public static Rational of(BigInteger value) {
        return new Rational(value, BigInteger.ONE);
    }

    public static Rational of(BigDecimal value) {
        Objects.requireNonNull(value, "Value cannot be null.");

        BigInteger numerator = value.unscaledValue();
        int scale = value.scale();

        if (scale >= 0) {
            return new Rational(numerator, BigInteger.TEN.pow(scale));
        }

        return new Rational(numerator.multiply(BigInteger.TEN.pow(-scale)), BigInteger.ONE);
    }

    // Converts the decimal interpretation of a double.
    public static Rational fromDouble(double value) {
        if (!Double.isFinite(value)) {
            throw new IllegalArgumentException("Value must be finite.");
        }

        return of(BigDecimal.valueOf(value));
    }

    // Parse integer, decimal, or fraction strings.
    public static Rational parse(String input) {
        Objects.requireNonNull(input, "Input cannot be null.");

        String value = input.trim();

        if (value.isEmpty()) {
            throw new NumberFormatException("Input cannot be empty.");
        }

        int slashIndex = value.indexOf('/');

        if (slashIndex >= 0) {
            if (slashIndex != value.lastIndexOf('/')) {
                throw new NumberFormatException("Invalid fraction: " + value);
            }

            BigInteger numerator = new BigInteger(value.substring(0, slashIndex).trim());

            BigInteger denominator = new BigInteger(value.substring(slashIndex + 1).trim());

            return new Rational(numerator, denominator);
        }

        return of(new BigDecimal(value));
    }

    // Getters
    public BigInteger getNumerator() {
        return numerator;
    }

    public BigInteger getDenominator() {
        return denominator;
    }

    // Arithmetic operations
    public Rational add(Rational other) {
        Objects.requireNonNull(other, "Other cannot be null.");

        BigInteger newNumerator = numerator.multiply(other.denominator).add(other.numerator.multiply(denominator));

        BigInteger newDenominator = denominator.multiply(other.denominator);

        return new Rational(newNumerator, newDenominator);
    }

    public Rational subtract(Rational other) {
        Objects.requireNonNull(other, "Other cannot be null.");

        BigInteger newNumerator = numerator.multiply(other.denominator).subtract(other.numerator.multiply(denominator));

        BigInteger newDenominator = denominator.multiply(other.denominator);

        return new Rational(newNumerator, newDenominator);
    }

    public Rational multiply(Rational other) {
        Objects.requireNonNull(other, "Other cannot be null.");

        return new Rational(numerator.multiply(other.numerator), denominator.multiply(other.denominator));
    }

    public Rational divide(Rational other) {
        Objects.requireNonNull(other, "Other cannot be null.");

        if (other.isZero()) {
            throw new ArithmeticException("Cannot divide by zero.");
        }

        return new Rational(numerator.multiply(other.denominator), denominator.multiply(other.numerator));
    }

    public Rational negate() {
        return new Rational(numerator.negate(), denominator);
    }

    public Rational abs() {
        return numerator.signum() < 0 ? negate() : this;
    }

    public Rational reciprocal() {
        if (isZero()) {
            throw new ArithmeticException("Zero does not have a reciprocal.");
        }

        return new Rational(denominator, numerator);
    }

    // Return the exact rational square root, if it exists.
    public Rational sqrtExact() {
        if (numerator.signum() < 0) {
            throw new ArithmeticException("Negative rational has no real square root.");
        }
        BigInteger[] num = numerator.sqrtAndRemainder();
        BigInteger[] den = denominator.sqrtAndRemainder();

        if (num[1].signum() != 0 || den[1].signum() != 0) {
            throw new ArithmeticException("Square root is not rational.");
        }

        return new Rational(num[0], den[0]);
    }

    // Checks
    public boolean isZero() {
        return numerator.equals(BigInteger.ZERO);
    }

    public boolean isInteger() {
        return denominator.equals(BigInteger.ONE);
    }

    // Conversions
    public BigDecimal toDecimal(MathContext context) {
        Objects.requireNonNull(context, "MathContext cannot be null.");

        return new BigDecimal(numerator).divide(new BigDecimal(denominator), context);
    }

    public double doubleValue() {
        return toDecimal(MathContext.DECIMAL128).doubleValue();
    }

    public int intValueExact() {
        BigInteger[] result = numerator.divideAndRemainder(denominator);

        if (!result[1].equals(BigInteger.ZERO)) {
            throw new ArithmeticException("Rational is not an integer.");
        }

        return result[0].intValueExact();
    }

    public long longValueExact() {
        BigInteger[] result = numerator.divideAndRemainder(denominator);

        if (!result[1].equals(BigInteger.ZERO)) {
            throw new ArithmeticException("Rational is not an integer.");
        }

        return result[0].longValueExact();
    }

    // Comparison
    @Override
    public int compareTo(Rational other) {
        Objects.requireNonNull(other, "Other cannot be null.");

        return numerator.multiply(other.denominator).compareTo(other.numerator.multiply(denominator));
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Rational other)) {
            return false;
        }

        return numerator.equals(other.numerator) && denominator.equals(other.denominator);
    }

    @Override
    public int hashCode() {
        return Objects.hash(numerator, denominator);
    }

    // Default fraction display.
    @Override
    public String toString() {
        if (denominator.equals(BigInteger.ONE)) {
            return numerator.toString();
        }

        return numerator + "/" + denominator;
    }
}
