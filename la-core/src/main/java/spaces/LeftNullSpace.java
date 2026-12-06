package spaces;

import core.Matrix;
import core.Vector;
import java.util.List;

public final class LeftNullSpace {
    private LeftNullSpace() {}

    public static List<Vector> basis(Matrix A) {
        return NullSpace.basis(A.transpose());
    }
}
