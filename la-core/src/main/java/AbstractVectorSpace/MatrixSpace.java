package AbstractVectorSpace;

import core.Matrix;
import core.Vector;
import numeric.Rational;

/** M_m,n(Q), standard basis E_ij ordered row by row. */
public final class MatrixSpace implements CoordinateSpace<Matrix> {
    private final int rows, cols, dimension;

    public MatrixSpace(int rows, int cols) {
        if (rows <= 0 || cols <= 0) {
            throw new IllegalArgumentException("Dimensions must be positive.");
        }
        this.rows = rows;
        this.cols = cols;
        this.dimension = Math.multiplyExact(rows, cols);
    }

    public int dimension() {
        return dimension;
    }

    public boolean contains(Matrix m) {
        return m != null && m.getRows() == rows && m.getCols() == cols;
    }

    public Vector coordinates(Matrix m) {
        if (!contains(m)) {
            throw new IllegalArgumentException("Matrix outside space.");
        }
        Rational[] c = new Rational[dimension];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                c[i * cols + j] = m.get(i, j);
            }
        }

        return new Vector(c);
    }

    public Matrix fromCoordinates(Vector v) {
        if (v == null || v.dimension() != dimension) {
            throw new IllegalArgumentException("Wrong coordinate dimension.");
        }
        Rational[][] data = new Rational[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                data[i][j] = v.get(i * cols + j);
            }
        }

        return new Matrix(data);
    }

    public Matrix zero() {
        return Matrix.of(new long[rows][cols]);
    }

    public Matrix add(Matrix a, Matrix b) {
        coordinates(a);
        coordinates(b);

        return a.add(b);
    }

    public Matrix scale(Rational scalar, Matrix value) {
        coordinates(value);

        return value.scale(scalar);
    }
}
