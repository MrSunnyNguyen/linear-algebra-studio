package eigens;

import core.Matrix;
import numeric.Rational;
import java.util.List;
import java.io.PrintStream;

public final class Eigenvalues {
    private Eigenvalues() {}

    public static List<Rational> compute(Matrix A) {
        return compute(A, null);
    }

    public static List<Rational> compute(Matrix A, PrintStream out) {
        if (A.getRows() != 2 || A.getCols() != 2) {
            throw new UnsupportedOperationException("Version 1 supports only 2x2 matrices.");
        }

        Rational a = A.get(0, 0);
        Rational b = A.get(0, 1);
        Rational c = A.get(1, 0);
        Rational d = A.get(1, 1);
        // Characteristic polynomial:
        // lambda^2 - trace(A)*lambda + det(A) = 0
        Rational trace = a.add(d);

        Rational determinant = a.multiply(d).subtract(b.multiply(c));

        Rational discriminant = trace.multiply(trace).subtract(Rational.of(4).multiply(determinant));

        if (out != null) {
            out.println("Trace = " + a + " + " + d + " = " + trace);
            out.println("Determinant = " + a + " * " + d + " - " + b + " * " + c + " = " + determinant);
            out.println("Characteristic equation: lambda^2 - (" + trace + ")lambda + (" + determinant + ") = 0");
            out.println("Discriminant = " + discriminant);
        }
        Rational squareRoot;

        try {
            squareRoot = discriminant.sqrtExact();
        } catch (ArithmeticException e) {
            throw new UnsupportedOperationException("This matrix has irrational or complex eigenvalues. " +
                "Exact Rational eigenvalue computation cannot represent them.", e);
        }

        Rational two = Rational.of(2);

        Rational lambda1 = trace.add(squareRoot).divide(two);
        Rational lambda2 = trace.subtract(squareRoot).divide(two);

        if (out != null) {
            out.println("lambda = (" + trace + " +/- " + squareRoot + ") / 2");
        }
        // Repeated eigenvalues are intentionally returned twice.
        return List.of(lambda1, lambda2);
    }
}
