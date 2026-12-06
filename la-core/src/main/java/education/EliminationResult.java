package education;

import core.Matrix;
import java.util.List;

public record EliminationResult(
    Matrix result,
    List<Integer> pivotColumns,
    List<RowOperationStep> steps
) {
    public EliminationResult {
        pivotColumns = List.copyOf(pivotColumns);
        steps = List.copyOf(steps);
    }

    public int rank() {
        return pivotColumns.size();
    }

    public int nullity() {
        return result.getCols() - rank();
    }
}
