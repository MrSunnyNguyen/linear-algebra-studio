package core;

import java.io.PrintStream;
import numeric.Rational;
import java.util.Arrays;
import java.util.Objects;

public final class Matrix {
    private final Rational[][] data;
    private final int rows;
    private final int cols;
    // Constructor
    public Matrix(Rational[][] data) {
        Objects.requireNonNull(data, "Matrix data cannot be null.");

        if (data.length == 0) {
            throw new IllegalArgumentException("Matrix must have at least one row.");
        }

        if (data[0] == null || data[0].length == 0) {
            throw new IllegalArgumentException("Matrix must have at least one column.");
        }

        this.rows = data.length;
        this.cols = data[0].length;

        this.data = new Rational[rows][cols];

        for (int i = 0; i < rows; i++) {
            if (data[i] == null || data[i].length != cols) {
                throw new IllegalArgumentException("All matrix rows must have the same length.");
            }

            for (int j = 0; j < cols; j++) {
                this.data[i][j] = Objects.requireNonNull(data[i][j], "Matrix elements cannot be null.");
            }
        }
    }

    // Factory methods
    public static Matrix of(long[][] values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[][] result = new Rational[values.length][];

        for (int i = 0; i < values.length; i++) {
            if (values[i] == null) {
                throw new IllegalArgumentException("Matrix rows cannot be null.");
            }

            result[i] = new Rational[values[i].length];

            for (int j = 0; j < values[i].length; j++) {
                result[i][j] = Rational.of(values[i][j]);
            }
        }

        return new Matrix(result);
    }

    public static Matrix ofDecimals(String[][] values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[][] result = new Rational[values.length][];

        for (int i = 0; i < values.length; i++) {
            if (values[i] == null) {
                throw new IllegalArgumentException("Matrix rows cannot be null.");
            }

            result[i] = new Rational[values[i].length];

            for (int j = 0; j < values[i].length; j++) {
                result[i][j] = Rational.parse(values[i][j]);
            }
        }

        return new Matrix(result);
    }

    public static Matrix ofDoubles(double[][] values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[][] result = new Rational[values.length][];

        for (int i = 0; i < values.length; i++) {
            if (values[i] == null) {
                throw new IllegalArgumentException("Matrix rows cannot be null.");
            }

            result[i] = new Rational[values[i].length];

            for (int j = 0; j < values[i].length; j++) {
                result[i][j] = Rational.fromDouble(values[i][j]);
            }
        }

        return new Matrix(result);
    }

    // Basic information
    public int getRows() {
        return rows;
    }

    public int getCols() {
        return cols;
    }

    public Rational get(int row, int col) {
        return data[row][col];
    }

    // Matrix addition
    public Matrix add(Matrix other) {
        checkSameDimensions(other);

        Rational[][] result = new Rational[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                result[i][j] = data[i][j].add(other.data[i][j]);
            }
        }

        return new Matrix(result);
    }

    // Matrix subtraction
    public Matrix subtract(Matrix other) {
        checkSameDimensions(other);

        Rational[][] result = new Rational[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                result[i][j] = data[i][j].subtract(other.data[i][j]);
            }
        }

        return new Matrix(result);
    }

    // Scalar multiplication
    public Matrix scale(Rational scalar) {
        Objects.requireNonNull(scalar, "Scalar cannot be null.");

        Rational[][] result = new Rational[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                result[i][j] = data[i][j].multiply(scalar);
            }
        }

        return new Matrix(result);
    }

    // Matrix multiplication
    public Matrix multiply(Matrix other) {
        Objects.requireNonNull(other, "Other matrix cannot be null.");

        if (cols != other.rows) {
            throw new IllegalArgumentException("Matrix multiplication requires columns of A " +
                "to equal rows of B.");
        }

        Rational[][] result = new Rational[rows][other.cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < other.cols; j++) {
                Rational sum = Rational.of(0);

                for (int k = 0; k < cols; k++) {
                    sum = sum.add(data[i][k].multiply(other.data[k][j]));
                }

                result[i][j] = sum;
            }
        }

        return new Matrix(result);
    }

    // Matrix-vector multiplication
    public Vector multiply(Vector vector) {
        Objects.requireNonNull(vector, "Vector cannot be null.");

        if (cols != vector.dimension()) {
            throw new IllegalArgumentException("Matrix columns must match vector dimension.");
        }

        Rational[] result = new Rational[rows];

        for (int i = 0; i < rows; i++) {
            Rational sum = Rational.of(0);

            for (int j = 0; j < cols; j++) {
                sum = sum.add(data[i][j].multiply(vector.get(j)));
            }

            result[i] = sum;
        }

        return new Vector(result);
    }

    // Transpose
    public Matrix transpose() {
        Rational[][] result = new Rational[cols][rows];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                result[j][i] = data[i][j];
            }
        }

        return new Matrix(result);
    }

    // Identity matrix
    public static Matrix zero(int rows, int cols) {
        if (rows < 1 || cols < 1) {
            throw new IllegalArgumentException("Matrix dimensions must be positive.");
        }
        Rational[][] result = new Rational[rows][cols];
        for (Rational[] row : result) {
            Arrays.fill(row, Rational.of(0));
        }
        return new Matrix(result);
    }

    public static Matrix identity(int n) {
        if (n <= 0) {
            throw new IllegalArgumentException("Identity matrix size must be positive.");
        }

        Rational[][] result = new Rational[n][n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                result[i][j] = (i == j) ? Rational.of(1) : Rational.of(0);
            }
        }

        return new Matrix(result);
    }

    // Dimension validation
    private void checkSameDimensions(Matrix other) {
        Objects.requireNonNull(other, "Other matrix cannot be null.");

        if (rows != other.rows || cols != other.cols) {
            throw new IllegalArgumentException("Matrix dimensions must match.");
        }
    }

    // Equality
    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Matrix other)) {
            return false;
        }

        return Arrays.deepEquals(data, other.data);
    }

    @Override
    public int hashCode() {
        return Arrays.deepHashCode(data);
    }

    // Display
    @Override
    public String toString() {
        return Arrays.deepToString(data);
    }

    // Print the supplied matrix, not necessarily this matrix.
    public void printMatrix(Matrix data, PrintStream out) {
        Objects.requireNonNull(data, "Matrix cannot be null.");
        data.printMatrix(out);
    }

    public void printMatrix(PrintStream out) {
        Objects.requireNonNull(out, "Output cannot be null.");

        for (int i = 0; i < rows; i++) {
            out.print("[ ");

            for (int j = 0; j < cols; j++) {
                out.print(data[i][j] + "  ");
            }
            out.println("]");
        }
    }
}
