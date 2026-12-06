package com.las.api.services;

import AbstractVectorSpace.*;
import algorithm.*;
import core.Matrix;
import core.Vector;
import com.las.api.dto.ReductionResponse.Value;
import eigens.*;
import numeric.Rational;
import spaces.*;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static com.las.api.services.ReductionService.*;

/** Adapts the existing library to the calculator API; no elimination logic here. */
public final class StudioService {
    public record Section(String label, String kind, Object value) {}
    public record Answer(boolean success, String operation, List<Section> sections, String trace) {}

    public Answer calculate(String operation, Map<?, ?> request) {
        Matrix a = parseMatrix(request, "matrix");
        List<Section> sections = new ArrayList<>();
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();

        try (PrintStream out = new PrintStream(buffer, true, StandardCharsets.UTF_8)) {
            switch (operation) {
                case "add", "subtract", "multiply", "matrix-space" -> {
                    Matrix b = parseMatrix(request, "second");
                    Matrix result = switch (operation) {
                        case "add" -> a.add(b);
                        case "subtract" -> a.subtract(b);
                        case "multiply" -> MatrixMultiplication.multiplyWithSteps(a, b, out);
                        default -> new MatrixSpace(a.getRows(), a.getCols()).add(a, b);
                    };
                    addMatrix(sections, "result", result);
                    if (operation.equals("matrix-space")) {
                        MatrixSpace space = new MatrixSpace(a.getRows(), a.getCols());
                        number(sections, "dimension", space.dimension());
                        addVector(sections, "coordinates", space.coordinates(result));
                        addVector(sections, "inputCoordinates", space.coordinates(a));
                        var basis = AbstractBasis.fromGenerators(space, List.of(a,b));
                        for (Matrix item : basis) addMatrix(sections,"basisMatrix",item);
                        number(sections,"spanDimension",basis.size());
                    } else if (!operation.equals("multiply")) {
                        for (int i = 0; i < result.getRows(); i++) {
                            for (int j = 0; j < result.getCols(); j++) {
                                out.printf("C[%d,%d] = %s %s %s = %s%n", i+1, j+1,
                                    a.get(i,j), operation.equals("add") ? "+" : "-", b.get(i,j), result.get(i,j));
                            }
                        }
                    }
                }
                case "scale" -> {
                    Rational k = parseValue(request.get("scalar"));
                    Matrix result = a.scale(k);
                    addMatrix(sections, "result", result);
                    for (int i = 0; i < a.getRows(); i++) {
                        for (int j = 0; j < a.getCols(); j++) {
                            out.printf("C[%d,%d] = %s * %s = %s%n", i + 1, j + 1, k, a.get(i,j), result.get(i,j));
                        }
                    }
                }
                case "transpose" -> {
                    Matrix result = a.transpose();
                    addMatrix(sections, "result", result);
                    for (int i = 0; i < a.getRows(); i++) {
                        for (int j = 0; j < a.getCols(); j++) {
                            out.printf("C[%d,%d] = A[%d,%d] = %s%n", j + 1, i + 1, i + 1, j + 1, a.get(i,j));
                        }
                    }
                }
                case "identity" -> {
                    if (a.getRows() != a.getCols()) throw new IllegalArgumentException("Identity requires square dimensions.");
                    addMatrix(sections, "result", Matrix.identity(a.getRows()));
                }
                case "zero" -> addMatrix(sections, "result", Matrix.zero(a.getRows(), a.getCols()));
                case "determinant" -> addValue(sections, "determinant", Determinants.determinant(a, out));
                case "inverse" -> {
                    Matrix inverse = InverseMatrix.inverse(a, out);
                    addMatrix(sections, "result", inverse);
                    addMatrix(sections, "verification", a.multiply(inverse));
                }
                case "cr" -> {
                    var result = CRFactorization.crFactorization(a, out);
                    addMatrix(sections, "C", result.C());
                    addMatrix(sections, "R", result.R());
                    addMatrix(sections, "reconstructed", result.C().multiply(result.R()));
                }
                case "vector-add", "vector-subtract", "dot", "cross" -> {
                    Vector u = rowVector(a);
                    Vector v = rowVector(parseMatrix(request, "second"));
                    switch (operation) {
                        case "vector-add" -> addVector(sections, "result", u.add(v));
                        case "vector-subtract" -> addVector(sections, "result", u.subtract(v));
                        case "dot" -> addValue(sections, "result", u.dot(v));
                        default -> addVector(sections, "result", u.cross(v));
                    }
                }
                case "vector-scale" -> addVector(sections, "result", rowVector(a).scale(parseValue(request.get("scalar"))));
                case "solve" -> {
                    var result = LinearSystem.solve(a, rowVector(parseMatrix(request, "second")), out);
                    sections.add(new Section("status", "text", result.status().name()));
                    result.particular().ifPresent(v -> addVector(sections, "particular", v));
                    addBasis(sections, "kernel", result.homogeneousBasis());
                    addMatrix(sections, "augmented", result.reduced());
                }
                case "least-squares" -> {
                    var result = LeastSquaresMethod.solve(a, rowVector(parseMatrix(request, "second")), out);
                    addVector(sections, "particular", result.solution());
                    addVector(sections, "fitted", result.fitted());
                    addVector(sections, "residual", result.residual());
                    addValue(sections, "squaredError", result.squaredError());
                    addBasis(sections, "kernel", result.homogeneousBasis());
                }
                case "rank", "spaces", "column-space", "row-space", "null-space", "left-null-space" -> {
                    var ranks = RankNullity.compute(a);
                    number(sections, "rank", ranks.rank());
                    number(sections, "nullity", ranks.nullity());
                    number(sections, "leftDimension", Dimension.leftNullSpace(a));
                    addMatrix(sections, "reduced", RREF.rref(a, out));
                    if (operation.equals("spaces") || operation.equals("column-space")) addBasis(sections, "columnSpace", ColumnSpace.basis(a));
                    if (operation.equals("spaces") || operation.equals("row-space")) addBasis(sections, "rowSpace", RowSpace.basis(a));
                    if (operation.equals("spaces") || operation.equals("null-space")) addBasis(sections, "kernel", NullSpace.basis(a, out));
                    if (operation.equals("spaces") || operation.equals("left-null-space")) addBasis(sections, "leftNullSpace", NullSpace.basis(a.transpose(), out));
                }
                case "basis", "independence", "span" -> {
                    List<Vector> generators = columns(a);
                    addMatrix(sections, "reduced", RREF.rref(a, out));
                    addBasis(sections, "basis", Basis.fromGenerators(generators));
                    number(sections, "dimension", Dimension.ofSpan(generators));
                    sections.add(new Section("independent", "boolean", Basis.isIndependent(generators)));
                    if (operation.equals("span")) {
                        Vector target = rowVector(parseMatrix(request, "second"));
                        var result = LinearSystem.solve(a, target, out);
                        sections.add(new Section("contains", "boolean", result.status() != LinearSystem.Status.INCONSISTENT));
                        result.particular().ifPresent(v -> addVector(sections, "coefficients", v));
                    }
                }
                case "transform" -> {
                    LinearTransformation transform = new LinearTransformation(a);
                    Vector v = rowVector(parseMatrix(request, "second"));
                    addVector(sections, "result", transform.apply(v));
                    addBasis(sections, "kernel", transform.kernelBasis());
                    addBasis(sections, "image", transform.imageBasis());
                    number(sections, "rank", transform.rank());
                    number(sections, "nullity", transform.nullity());
                    sections.add(new Section("injective", "boolean", transform.isInjective()));
                    sections.add(new Section("surjective", "boolean", transform.isSurjective()));
                    sections.add(new Section("isomorphism", "boolean", transform.isIsomorphism()));
                }
                case "eigen" -> {
                    for (Rational lambda : Eigenvalues.compute(a, out).stream().distinct().toList()) {
                        addValue(sections, "eigenvalue", lambda);
                        addBasis(sections, "eigenspace", Eigenvectors.eigenspaceBasis(a, lambda, out));
                    }
                }
                case "eigenspace" -> {
                    Rational lambda = parseValue(request.get("scalar"));
                    addValue(sections, "eigenvalue", lambda);
                    addBasis(sections, "eigenspace", Eigenvectors.eigenspaceBasis(a, lambda, out));
                }
                case "abstract-map" -> {
                    PolynomialSpace domain = new PolynomialSpace(a.getCols() - 1);
                    PolynomialSpace codomain = new PolynomialSpace(a.getRows() - 1);
                    Vector coefficients = rowVector(parseMatrix(request, "second"));
                    AbstractLinearMap<Polynomial, Polynomial> map = new AbstractLinearMap<>(domain, codomain, a);
                    Polynomial result = map.apply(domain.fromCoordinates(coefficients));
                    sections.add(new Section("polynomialImage", "text", result.toString()));
                    addVector(sections, "coordinates", codomain.coordinates(result));
                    number(sections, "rank", map.rank());
                    number(sections, "nullity", map.nullity());
                    addBasis(sections, "kernel", map.kernelBasis().stream().map(domain::coordinates).toList());
                    addBasis(sections, "image", map.imageBasis().stream().map(codomain::coordinates).toList());
                    sections.add(new Section("injective", "boolean", map.isInjective()));
                    sections.add(new Section("surjective", "boolean", map.isSurjective()));
                }
                case "polynomial" -> {
                    Vector p = rowVector(a);
                    Vector q = rowVector(parseMatrix(request, "second"));
                    PolynomialSpace space = new PolynomialSpace(Math.max(p.dimension(), q.dimension()) - 1);
                    Polynomial first = polynomial(p), second = polynomial(q);
                    Polynomial sum = space.add(first, second);
                    addVector(sections, "coordinates", space.coordinates(sum));
                    sections.add(new Section("polynomialSum", "text", sum.toString()));
                    Rational x = parseValue(request.get("scalar"));
                    addValue(sections, "evaluation", first.evaluate(x));
                    number(sections, "dimension", space.dimension());
                    addVector(sections, "inputCoordinates", space.coordinates(first));
                    addBasis(sections,"standardBasis",space.standardBasis().stream().map(space::coordinates).toList());
                    addBasis(sections,"spanBasis",AbstractBasis.fromGenerators(space,List.of(first,second)).stream().map(space::coordinates).toList());
                    Rational power = Rational.of(1);
                    Rational total = Rational.of(0);
                    for (int i=0;i<space.dimension();i++) {
                        Rational term = first.coefficient(i).multiply(power);
                        total = total.add(term);
                        out.printf("Term %d: %s * %s = %s; running sum = %s%n", i, first.coefficient(i), power, term, total);
                        power=power.multiply(x);
                    }
                }
                case "matrix-equal" -> sections.add(new Section("equal", "boolean", a.equals(parseMatrix(request, "second"))));
                case "vector-equal" -> sections.add(new Section("equal", "boolean", rowVector(a).equals(rowVector(parseMatrix(request, "second")))));
                case "ambient-basis", "spans-ambient" -> {
                    var generators = columns(a);
                    number(sections, "dimension", Dimension.ofSpan(generators));
                    sections.add(new Section("independent", "boolean", Basis.isIndependent(generators)));
                    sections.add(new Section("contains", "boolean", operation.equals("ambient-basis")
                        ? Basis.isBasisOfAmbientSpace(generators, a.getRows()) : Span.spansAmbientSpace(generators, a.getRows())));
                }
                case "basis-of-span" -> {
                    Matrix b = parseMatrix(request, "second");
                    if (a.getRows() != b.getRows()) throw new IllegalArgumentException("Ambient dimensions must match.");
                    sections.add(new Section("contains", "boolean", Basis.isBasisOfSpan(columns(a), columns(b))));
                    addBasis(sections, "basis", Basis.fromGenerators(columns(a)));
                }
                case "space-dimensions" -> {
                    number(sections, "columnDimension", Dimension.columnSpace(a));
                    number(sections, "rowDimension", Dimension.rowSpace(a));
                    number(sections, "nullity", Dimension.nullSpace(a));
                    number(sections, "leftDimension", Dimension.leftNullSpace(a));
                }
                case "transform-batch" -> {
                    Matrix b = parseMatrix(request, "second");
                    LinearTransformation transform = new LinearTransformation(a);
                    List<Vector> images = columns(b).stream().map(transform::apply).toList();
                    addMatrix(sections, "result", Span.asColumns(images));
                    addBasis(sections, "image", transform.imageBasis());
                    number(sections, "rank", transform.rank());
                }
                case "compose" -> {
                    var result = new LinearTransformation(a).compose(new LinearTransformation(parseMatrix(request, "second")));
                    addMatrix(sections, "result", result.matrix());
                    number(sections, "rank", result.rank());
                    sections.add(new Section("isomorphism", "boolean", result.isIsomorphism()));
                }
                case "polynomial-basis" -> {
                    PolynomialSpace space = new PolynomialSpace(a.getRows() - 1);
                    List<Polynomial> generators = columns(a).stream().map(space::fromCoordinates).toList();
                    addBasis(sections, "basis", AbstractBasis.fromGenerators(space, generators).stream().map(space::coordinates).toList());
                    number(sections, "dimension", AbstractBasis.dimensionOfSpan(space, generators));
                    sections.add(new Section("independent", "boolean", AbstractBasis.isIndependent(space, generators)));
                    sections.add(new Section("ambientBasis", "boolean", AbstractBasis.isBasis(space, generators)));
                }
                case "polynomial-scale" -> {
                    Vector p = rowVector(a);
                    PolynomialSpace space = new PolynomialSpace(p.dimension()-1);
                    Polynomial result = space.scale(parseValue(request.get("scalar")), polynomial(p));
                    addVector(sections, "coordinates", space.coordinates(result));
                    sections.add(new Section("result", "text", result.toString()));
                }
                case "row-swap", "row-scale", "row-replace" -> {
                    Vector indices = rowVector(parseMatrix(request, "second"));
                    int count = operation.equals("row-scale") ? 1 : 2;
                    if (indices.dimension() != count) throw new IllegalArgumentException("Enter the target row, and source row when required.");
                    int target = rowIndex(indices.get(0), a.getRows());
                    int source = count == 2 ? rowIndex(indices.get(1), a.getRows()) : -1;
                    if (source == target) throw new IllegalArgumentException("Choose distinct rows.");
                    Rational factor = operation.equals("row-swap") ? Rational.of(1) : parseValue(request.get("scalar"));
                    if (operation.equals("row-scale") && factor.isZero()) throw new IllegalArgumentException("Row scaling requires a nonzero factor.");
                    Rational[][] data = new Rational[a.getRows()][a.getCols()];
                    for (int i=0; i<a.getRows(); i++) for(int j=0; j<a.getCols(); j++) {
                        data[i][j] = a.get(i,j);
                        if (operation.equals("row-swap")) {
                            if(i==target) data[i][j]=a.get(source,j);
                            if(i==source) data[i][j]=a.get(target,j);
                        } else if(i==target) {
                            data[i][j]=operation.equals("row-scale") ? factor.multiply(a.get(i,j)) : a.get(i,j).add(factor.multiply(a.get(source,j)));
                        }
                    }
                    addMatrix(sections,"result",new Matrix(data));
                    out.println(operation.equals("row-swap") ? "Swap R"+target+" <-> R"+source : operation.equals("row-scale") ? "R"+target+" = ("+factor+")R"+target : "R"+target+" = R"+target+" + ("+factor+")R"+source);
                }
                default -> throw new IllegalArgumentException("Unsupported operation.");
            }
        }
        return new Answer(true, operation, List.copyOf(sections), buffer.toString(StandardCharsets.UTF_8));
    }

    private static int rowIndex(Rational r, int rows) {
        for (int i=1; i<=rows; i++) if (r.equals(Rational.of(i))) return i-1;
        throw new IllegalArgumentException("Row index must be an integer from 1 to " + rows);
    }

    private static Vector rowVector(Matrix matrix) {
        if (matrix.getRows() != 1) throw new IllegalArgumentException("Enter a vector as one row.");
        Rational[] values = new Rational[matrix.getCols()];
        for (int j = 0; j < values.length; j++) values[j] = matrix.get(0, j);
        return new Vector(values);
    }

    private static List<Vector> columns(Matrix matrix) {
        List<Vector> vectors = new ArrayList<>();
        for (int j = 0; j < matrix.getCols(); j++) {
            Rational[] entries = new Rational[matrix.getRows()];
            for (int i = 0; i < entries.length; i++) entries[i] = matrix.get(i, j);
            vectors.add(new Vector(entries));
        }
        return vectors;
    }

    private static Polynomial polynomial(Vector vector) {
        Rational[] values = new Rational[vector.dimension()];
        for (int i = 0; i < values.length; i++) values[i] = vector.get(i);
        return new Polynomial(values);
    }


    private static List<Value> vector(Vector v) {
        List<Value> values = new ArrayList<>();
        for (int i = 0; i < v.dimension(); i++) values.add(value(v.get(i)));
        return values;
    }

    private static void addMatrix(List<Section> sections, String label, Matrix m) {
        sections.add(new Section(label, "matrix", matrix(m)));
    }
    private static void addVector(List<Section> sections, String label, Vector v) {
        sections.add(new Section(label, "vector", vector(v)));
    }
    private static void addBasis(List<Section> sections, String label, List<Vector> basis) {
        sections.add(new Section(label, "basis", basis.stream().map(StudioService::vector).toList()));
    }
    private static void addValue(List<Section> sections, String label, Rational r) {
        sections.add(new Section(label, "rational", value(r)));
    }
    private static void number(List<Section> sections, String label, int n) {
        sections.add(new Section(label, "number", n));
    }
}
