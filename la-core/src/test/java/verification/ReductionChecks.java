package verification;

import algorithm.RREF;
import core.Matrix;
import education.EliminationResult;
import education.RowOperationStep;
import numeric.Rational;
import java.util.List;

public final class ReductionChecks {
    public static void main(String[] args) {
        run();
        System.out.println("PASS: structured reduction, REF, replay and zero matrix checks.");
    }

    public static void run() {
        Matrix a = Matrix.of(new long[][] {{0, 2, 4}, {1, 3, 5}, {2, 6, 10}});
        EliminationResult r = RREF.explain(a, true);
        EliminationResult f = RREF.explain(a, false);
        check(r.result().equals(RREF.rref(a)));
        check(f.result().equals(RREF.ref(a)));
        check(RREF.rref(f.result()).equals(r.result()));
        check(r.pivotColumns().equals(List.of(0, 1)) && r.rank() == 2 && r.nullity() == 1);
        check(a.equals(Matrix.of(new long[][] {{0, 2, 4}, {1, 3, 5}, {2, 6, 10}})));
        for (EliminationResult result : List.of(r, f)) {
            Matrix previous = a;
            for (RowOperationStep step : result.steps()) {
                Rational[][] next = new Rational[previous.getRows()][previous.getCols()];
                for (int i = 0; i < next.length; i++) {
                    for (int j = 0; j < next[i].length; j++) {
                        Rational old = previous.get(i, j);
                        if (step.type() == RowOperationStep.Type.SWAP && i == step.targetRow()) {
                            old = previous.get(step.sourceRow(), j);
                        } else if (step.type() == RowOperationStep.Type.SWAP && i == step.sourceRow()) {
                            old = previous.get(step.targetRow(), j);
                        } else if (step.type() == RowOperationStep.Type.SCALE && i == step.targetRow()) {
                            old = old.multiply(step.factor());
                        } else if (step.type() == RowOperationStep.Type.REPLACE && i == step.targetRow()) {
                            old = old.add(previous.get(step.sourceRow(), j).multiply(step.factor()));
                        }
                        next[i][j] = old;
                    }
                }
                check(new Matrix(next).equals(step.matrixAfter()));
                previous = step.matrixAfter();
            }
            check(previous.equals(result.result()));
            check(result.steps().get(0).matrixAfter().equals(a));
        }
        Matrix z = Matrix.zero(2, 3);
        check(RREF.explain(z, true).rank() == 0);
        check(RREF.explain(z, true).steps().size() == 1);
        check(z.add(Matrix.zero(2, 3)).equals(z));
        check(RREF.explain(Matrix.ofDecimals(new String[][] {{"1/3", "2/3"}}), true)
            .result().equals(Matrix.of(new long[][] {{1, 2}})));
    }

    private static void check(boolean condition) {
        if (!condition) {
            throw new AssertionError("Reduction check failed");
        }
    }
}
