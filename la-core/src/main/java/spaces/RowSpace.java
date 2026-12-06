package spaces;

import core.Matrix;
import core.Vector;
import java.util.List;

public final class RowSpace {
    private RowSpace() {}

    // Rows of A are columns of A^T, viewed as vectors in Q^n.
    public static List<Vector> basis(Matrix A) {
        return ColumnSpace.basis(A.transpose());
    }
}
