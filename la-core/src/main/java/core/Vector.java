package core;

import numeric.Rational;
import java.util.Arrays;
import java.util.Objects;

public final class Vector {
    private final Rational[] components;
    // Constructor
    public Vector(Rational... components) {
        Objects.requireNonNull(components, "Components cannot be null.");

        if (components.length == 0) {
            throw new IllegalArgumentException("Vector must have at least one component.");
        }

        this.components = components.clone();

        for (Rational component : this.components) {
            Objects.requireNonNull(component, "Vector components cannot be null.");
        }
    }

    // Factory methods
    public static Vector of(long... values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[] result = new Rational[values.length];

        for (int i = 0; i < values.length; i++) {
            result[i] = Rational.of(values[i]);
        }

        return new Vector(result);
    }

    public static Vector ofDecimals(String... values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[] result = new Rational[values.length];

        for (int i = 0; i < values.length; i++) {
            result[i] = Rational.parse(values[i]);
        }

        return new Vector(result);
    }

    public static Vector ofDoubles(double... values) {
        Objects.requireNonNull(values, "Values cannot be null.");

        Rational[] result = new Rational[values.length];

        for (int i = 0; i < values.length; i++) {
            result[i] = Rational.fromDouble(values[i]);
        }

        return new Vector(result);
    }

    // Basic information
    public int dimension() {
        return components.length;
    }

    public Rational get(int index) {
        return components[index];
    }

    // Vector addition
    public Vector add(Vector other) {
        checkSameDimension(other);

        Rational[] result = new Rational[dimension()];

        for (int i = 0; i < dimension(); i++) {
            result[i] = components[i].add(other.components[i]);
        }

        return new Vector(result);
    }

    // Vector subtraction
    public Vector subtract(Vector other) {
        checkSameDimension(other);

        Rational[] result = new Rational[dimension()];

        for (int i = 0; i < dimension(); i++) {
            result[i] = components[i].subtract(other.components[i]);
        }

        return new Vector(result);
    }

    // Scalar multiplication
    public Vector scale(Rational scalar) {
        Objects.requireNonNull(scalar, "Scalar cannot be null.");

        Rational[] result = new Rational[dimension()];

        for (int i = 0; i < dimension(); i++) {
            result[i] = components[i].multiply(scalar);
        }

        return new Vector(result);
    }

    // Dot product
    public Rational dot(Vector other) {
        checkSameDimension(other);

        Rational result = Rational.of(0);

        for (int i = 0; i < dimension(); i++) {
            result = result.add(components[i].multiply(other.components[i]));
        }

        return result;
    }

    // Cross product is defined here only for three-dimensional vectors.
    public Vector cross(Vector other) {
        checkSameDimension(other);

        if (dimension() != 3) {
            throw new IllegalArgumentException("Cross product requires 3D vectors.");
        }

        return new Vector(get(1).multiply(other.get(2)).subtract(get(2).multiply(other.get(1))), get(2).multiply(other.get(0)).subtract(get(0).multiply(other.get(2))),
            get(0).multiply(other.get(1)).subtract(get(1).multiply(other.get(0))));
    }

    // Dimension validation
    private void checkSameDimension(Vector other) {
        Objects.requireNonNull(other, "Other vector cannot be null.");

        if (dimension() != other.dimension()) {
            throw new IllegalArgumentException("Vector dimensions must match.");
        }
    }

    // Equality
    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Vector other)) {
            return false;
        }

        return Arrays.equals(components, other.components);
    }

    @Override
    public int hashCode() {
        return Arrays.hashCode(components);
    }

    // Display
    @Override
    public String toString() {
        return Arrays.toString(components);
    }
}
