package algorithm;

import core.Matrix;
import core.Vector;
import spaces.*;
import java.util.*;

// Matrix-induced transformation T: Q^n -> Q^m, in standard coordinates.
public final class LinearTransformation {
    private final Matrix matrix;

    public LinearTransformation(Matrix matrix) {
        this.matrix = Objects.requireNonNull(matrix);
    }

    public Matrix matrix() {
        return matrix;
    }

    public int domainDimension() {
        return matrix.getCols();
    }

    public int codomainDimension() {
        return matrix.getRows();
    }

    public Vector apply(Vector v) {
        return matrix.multiply(v);
    }

    public List<Vector> kernelBasis() {
        return NullSpace.basis(matrix);
    }

    public List<Vector> imageBasis() {
        return ColumnSpace.basis(matrix);
    }

    public int rank() {
        return RankNullity.rank(matrix);
    }

    public int nullity() {
        return domainDimension() - rank();
    }

    public boolean isInjective() {
        return nullity() == 0;
    }

    public boolean isSurjective() {
        return rank() == codomainDimension();
    }

    public boolean isIsomorphism() {
        return isInjective() && isSurjective();
    }

    // this.compose(before) means this ∘ before: first before, then this.
    public LinearTransformation compose(LinearTransformation before) {
        return new LinearTransformation(matrix.multiply(Objects.requireNonNull(before).matrix));
    }
}
