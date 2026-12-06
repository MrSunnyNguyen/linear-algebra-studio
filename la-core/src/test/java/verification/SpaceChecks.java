package verification;

import core.Matrix;
import core.Vector;
import spaces.*;
import java.util.*;
import static verification.Checks.*;

final class SpaceChecks {
    static void subspaces() {
        Matrix a = Matrix.of(new long[][] {{1, 2, 3}, {2, 4, 6}});
        eq(List.of(0), ColumnSpace.pivotColumns(a));
        eq(List.of(Vector.of(1, 2)), ColumnSpace.basis(a));
        eq(List.of(Vector.of(1, 2, 3)), RowSpace.basis(a));
        eq(List.of(Vector.of(-2, 1, 0), Vector.of(-3, 0, 1)), NullSpace.basis(a));
        eq(List.of(Vector.of(-2, 1)), LeftNullSpace.basis(a));
        eq(new RankNullity.Result(1, 2, 3), RankNullity.compute(a));
        yes(RankNullity.compute(a).satisfiesTheorem());
        eq(1, Dimension.columnSpace(a));
        eq(1, Dimension.rowSpace(a));
        eq(2, Dimension.nullSpace(a));
        eq(1, Dimension.leftNullSpace(a));
        eq(List.of(), ColumnSpace.basis(Matrix.of(new long[][] {{0, 0}})));
        eq(2, NullSpace.basis(Matrix.of(new long[][] {{0, 0}})).size());
        eq(List.of(), NullSpace.basis(Matrix.identity(3)));
        List<Vector> g = List.of(Vector.of(1, 2), Vector.of(2, 4));
        yes(!Basis.isIndependent(g));
        eq(List.of(Vector.of(1, 2)), Basis.fromGenerators(g));
        eq(1, Dimension.ofSpan(g));
        yes(Span.contains(g, Vector.of(3, 6)));
        yes(!Span.contains(g, Vector.of(1, 0)));
        yes(Basis.isBasisOfSpan(List.of(Vector.of(3, 6)), g));
        yes(!Basis.isBasisOfSpan(List.of(Vector.of(1, 0)), g));
        yes(Basis.isBasisOfAmbientSpace(List.of(Vector.of(1, 0), Vector.of(0, 1)), 2));
        yes(Basis.isIndependent(List.of()));
        yes(Span.contains(List.of(), Vector.of(0, 0)));
        yes(!Span.contains(List.of(), Vector.of(0, 1)));
        eq(0, Dimension.ofSpan(List.of()));
        yes(Basis.isBasisOfSpan(List.of(), List.of(Vector.of(0, 0))));
        throwsType(IllegalArgumentException.class, () -> Span.contains(g, Vector.of(1)));
        throwsType(IllegalArgumentException.class, () -> Basis.isIndependent(List.of(Vector.of(1), Vector.of(1,
            2))));
    }

    static void randomized() {
        Random random = new Random(20261201);

        for (int trial = 0; trial < 150; trial++) {
            int m = 1 + random.nextInt(5), n = 1 + random.nextInt(5);
            long[][] entries = new long[m][n];

            for (long[] row : entries) {
                for (int j = 0; j < n; j++) {
                    row[j] = random.nextInt(7) - 3;
                }
            }
            Matrix a = Matrix.of(entries);
            var r = RankNullity.compute(a);
            eq(n - r.rank(), NullSpace.basis(a).size());
            eq(m - r.rank(), LeftNullSpace.basis(a).size());
            eq(r.rank(), RankNullity.rank(a.transpose()));
            yes(Basis.isIndependent(ColumnSpace.basis(a)));

            for (Vector v : NullSpace.basis(a)) {
                eq(Vector.of(new long[m]), a.multiply(v));
            }

            for (Vector v : LeftNullSpace.basis(a)) {
                eq(Vector.of(new long[n]), a.transpose().multiply(v));
            }
            Vector b = a.multiply(Vector.of(java.util.stream.LongStream.range(1, n + 1).toArray()));
            var solve = algorithm.LinearSystem.solve(a, b);
            eq(b, a.multiply(solve.particular().orElseThrow()));
            var ls = algorithm.LeastSquaresMethod.solve(a, Vector.of(java.util.stream.LongStream.range(0, m).toArray()));
            eq(Vector.of(new long[n]), a.transpose().multiply(ls.residual()));
        }
    }
}
