package education;

import core.Matrix;
import numeric.Rational;

/** A snapshot taken after an elementary row operation. Indices are zero-based. */
public record RowOperationStep(
    int number,
    Type type,
    int targetRow,
    int sourceRow,
    int pivotColumn,
    Rational factor,
    Matrix matrixAfter
) {
    public enum Type { INITIAL, SWAP, SCALE, REPLACE }
}
