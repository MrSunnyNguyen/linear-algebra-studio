package eigens;

import spaces.NullSpace;
import core.Matrix;
import core.Vector;
import numeric.Rational;
import java.util.List;
import java.io.PrintStream;

public final class Eigenvectors {
    private Eigenvectors() {}

    public static List<Vector> eigenspaceBasis(Matrix A, Rational eigenvalue) {
        return eigenspaceBasis(A, eigenvalue, null);
    }

    public static List<Vector> eigenspaceBasis(Matrix A, Rational eigenvalue, PrintStream out) {
        if (A.getRows() != A.getCols()) {
            throw new IllegalArgumentException("Eigenvectors require a square matrix.");
        }

        int n = A.getRows();

        Matrix lambdaI = Matrix.identity(n).scale(eigenvalue);

        Matrix shiftedMatrix = A.subtract(lambdaI);

        if (out != null) {
            out.println("Solve (A - lambda I)x = 0 for lambda = " + eigenvalue);
            shiftedMatrix.printMatrix(out);
        }
        List<Vector> basis = NullSpace.basis(shiftedMatrix, out);

        if (basis.isEmpty()) {
            throw new IllegalArgumentException("The given value is not an eigenvalue of this matrix.");
        }

        return basis;
    }
}
