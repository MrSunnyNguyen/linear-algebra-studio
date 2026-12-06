package AbstractVectorSpace;

import core.Matrix;
import algorithm.LinearTransformation;
import java.util.*;

/** A linear map specified by its matrix in the coordinate bases of two spaces. */
public final class AbstractLinearMap<S, T> {
    private final CoordinateSpace<S> domain;
    private final CoordinateSpace<T> codomain;
    private final LinearTransformation transformation;

    public AbstractLinearMap(CoordinateSpace<S> domain, CoordinateSpace<T> codomain, Matrix matrix) {
        this.domain = Objects.requireNonNull(domain);
        this.codomain = Objects.requireNonNull(codomain);
        transformation = new LinearTransformation(matrix);

        if (matrix.getCols() != domain.dimension() || matrix.getRows() != codomain.dimension()) {
            throw new IllegalArgumentException("Matrix shape does not match spaces.");
        }
    }

    public T apply(S value) {
        return codomain.fromCoordinates(transformation.apply(domain.coordinates(value)));
    }

    public List<S> kernelBasis() {
        return transformation.kernelBasis().stream().map(domain::fromCoordinates).toList();
    }

    public List<T> imageBasis() {
        return transformation.imageBasis().stream().map(codomain::fromCoordinates).toList();
    }

    public int rank() {
        return transformation.rank();
    }

    public int nullity() {
        return transformation.nullity();
    }

    public boolean isInjective() {
        return transformation.isInjective();
    }

    public boolean isSurjective() {
        return transformation.isSurjective();
    }
}
