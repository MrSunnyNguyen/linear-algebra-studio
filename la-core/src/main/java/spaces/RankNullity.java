package spaces;

import core.Matrix;

public final class RankNullity {
    private RankNullity() {}

    public record Result(int rank, int nullity, int domainDimension) {
        public boolean satisfiesTheorem() {
            return rank + nullity == domainDimension;
        }
    }

    public static int rank(Matrix A) {
        return ColumnSpace.pivotColumns(A).size();
    }

    public static int nullity(Matrix A) {
        return A.getCols() - rank(A);
    }

    public static Result compute(Matrix A) {
        int rank = rank(A);

        return new Result(rank, A.getCols() - rank, A.getCols());
    }
}
