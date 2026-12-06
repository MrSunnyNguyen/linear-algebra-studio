package verification;

import algorithm.*;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import eigens.*;
import java.io.*;
import java.util.*;
import static verification.Checks.*;

final class AlgorithmChecks {
    private static final PrintStream SILENT = new PrintStream(OutputStream.nullOutputStream());

    static void elimination() {
        Matrix a = Matrix.of(new long[][] {{0, 2, 4}, {1, 3, 5}});
        eq(Matrix.of(new long[][] {{1, 0, -1}, {0, 1, 2}}), RREF.rref(a));
        eq(Matrix.of(new long[][] {{0, 2, 4}, {1, 3, 5}}), a);
        eq(RREF.rref(a), RREF.rref(RREF.rref(a)));
        Matrix b = Matrix.of(new long[][] {{0, 1}, {2, 3}});
        eq(Rational.of(-2), Determinants.determinant(b, SILENT));
        Matrix inv = InverseMatrix.inverse(b, SILENT);
        eq(Matrix.identity(2), b.multiply(inv));
        eq(Matrix.identity(2), inv.multiply(b));
        eq(b.multiply(inv), MatrixMultiplication.multiplyWithSteps(b, inv, SILENT));
        Matrix singular = Matrix.of(new long[][] {{1, 2}, {2, 4}});
        eq(Rational.of(0), Determinants.determinant(singular, SILENT));
        throwsType(ArithmeticException.class, () -> InverseMatrix.inverse(singular, SILENT));
        throwsType(IllegalArgumentException.class, () -> InverseMatrix.inverse(a, SILENT));
        var cr = CRFactorization.crFactorization(a, SILENT);
        eq(a, cr.C().multiply(cr.R()));
        throwsType(UnsupportedOperationException.class, () -> CRFactorization.crFactorization(Matrix.of(new long[][] {{0}}),
            SILENT));
        ByteArrayOutputStream log = new ByteArrayOutputStream();
        eq(RREF.rref(a), RREF.rref(a, new PrintStream(log)));
        yes(log.size() > 0);
    }

    static void systems() {
        Matrix a = Matrix.of(new long[][] {{1, 2}, {2, 4}});
        var unique = LinearSystem.solve(Matrix.identity(2), Vector.of(3, 4));
        eq(LinearSystem.Status.UNIQUE, unique.status());
        eq(Vector.of(3, 4), unique.particular().orElseThrow());
        var infinite = LinearSystem.solve(a, Vector.of(3, 6));
        eq(LinearSystem.Status.INFINITE, infinite.status());
        eq(Vector.of(3, 6), a.multiply(infinite.particular().orElseThrow()));
        eq(1, infinite.homogeneousBasis().size());
        eq(Vector.of(0, 0), a.multiply(infinite.homogeneousBasis().get(0)));
        var inconsistent = LinearSystem.solve(a, Vector.of(3, 7));
        eq(LinearSystem.Status.INCONSISTENT, inconsistent.status());
        yes(inconsistent.particular().isEmpty());
        eq(LinearSystem.Status.INFINITE, LinearSystem.solve(Matrix.of(new long[][] {{0, 0}}), Vector.of(0)).status());
        throwsType(IllegalArgumentException.class, () -> LinearSystem.solve(a, Vector.of(1)));
        Matrix design = Matrix.of(new long[][] {{1, 0}, {1, 1}, {1, 2}});
        var ls = LeastSquaresMethod.solve(design, Vector.of(1, 2, 2));
        eq(Vector.ofDecimals("7/6", "1/2"), ls.solution());
        eq(new Rational(1, 6), ls.squaredError());
        eq(Vector.of(0, 0), design.transpose().multiply(ls.residual()));
        yes(ls.isUnique());
        var deficient = LeastSquaresMethod.solve(a, Vector.of(1, 3));
        yes(!deficient.isUnique());
        eq(Vector.of(0, 0), a.transpose().multiply(deficient.residual()));
        eq(Vector.of(0, 0), a.multiply(deficient.homogeneousBasis().get(0)));
        var zero = LeastSquaresMethod.solve(Matrix.of(new long[][] {{0, 0}}), Vector.of(5));
        eq(Rational.of(25), zero.squaredError());
        yes(!zero.isUnique());
    }

    static void transformationAndEigen() {
        var t = new LinearTransformation(Matrix.of(new long[][] {{1, 2, 3}, {0, 1, 1}}));
        eq(Vector.of(6, 2), t.apply(Vector.of(1, 1, 1)));
        eq(2, t.rank());
        eq(1, t.nullity());
        yes(t.isSurjective());
        yes(!t.isInjective());
        var embedding = new LinearTransformation(Matrix.of(new long[][] {{1, 0}, {0, 1}, {0, 0}}));
        yes(embedding.isInjective());
        yes(!embedding.isSurjective());
        eq(t.apply(embedding.apply(Vector.of(3, 4))), t.compose(embedding).apply(Vector.of(3, 4)));
        yes(new LinearTransformation(Matrix.identity(2)).isIsomorphism());
        Matrix e = Matrix.of(new long[][] {{2, 1}, {0, 3}});
        eq(List.of(Rational.of(3), Rational.of(2)), Eigenvalues.compute(e));

        for (Rational lambda : Eigenvalues.compute(e)) {
            for (Vector v : Eigenvectors.eigenspaceBasis(e, lambda)) {
                eq(v.scale(lambda), e.multiply(v));
            }
        }
        eq(2, Eigenvectors.eigenspaceBasis(Matrix.identity(2), Rational.of(1)).size());
        eq(1, Eigenvectors.eigenspaceBasis(Matrix.of(new long[][] {{1, 1}, {0, 1}}), Rational.of(1)).size());
        throwsType(UnsupportedOperationException.class, () -> Eigenvalues.compute(Matrix.of(new long[][] {{0, 1}, {2, 0}})));
        throwsType(UnsupportedOperationException.class, () -> Eigenvalues.compute(Matrix.of(new long[][] {{0, -1}, {1, 0}})));
        throwsType(UnsupportedOperationException.class, () -> Eigenvalues.compute(Matrix.identity(3)));
        throwsType(IllegalArgumentException.class, () -> Eigenvectors.eigenspaceBasis(e, Rational.of(7)));
    }
}
