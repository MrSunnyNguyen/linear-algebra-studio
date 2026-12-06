package com.las.api.services;

import algorithm.RREF;
import core.Matrix;
import numeric.Rational;
import education.EliminationResult;
import com.las.api.dto.ReductionResponse;
import com.las.api.dto.ReductionResponse.Value;
import com.las.api.dto.ReductionResponse.Step;
import java.math.BigInteger;
import java.util.List;
import java.util.Map;

/** Transport-independent API boundary. Core arithmetic remains in la-core. */
public final class ReductionService {
    public static final int MAX_BODY = 16_384;
    public static final int MAX_SIZE = 8;
    public static final int MAX_DIGITS = 24;

    public ReductionResponse calculate(String operation, Map<?, ?> request) {
        if (!operation.equals("rref") && !operation.equals("ref")) {
            throw new IllegalArgumentException("Unsupported operation.");
        }
        Matrix input = parseMatrix(request, "matrix");
        EliminationResult result = RREF.explain(input, operation.equals("rref"));
        List<Step> steps = result.steps().stream().map(s -> new Step(s.number(), s.type().name(),
            s.targetRow(), s.sourceRow(), s.pivotColumn(), value(s.factor()), matrix(s.matrixAfter()))).toList();
        return new ReductionResponse(true, operation, matrix(result.result()), result.rank(), result.nullity(),
            result.pivotColumns(), steps);
    }

    static Matrix parseMatrix(Map<?, ?> request, String key) {
        if (request == null || !(request.get(key) instanceof List<?> rows)
            || rows.isEmpty() || rows.size() > MAX_SIZE) {
            throw new IllegalArgumentException("Matrix must have 1 to 8 rows.");
        }
        Rational[][] data = new Rational[rows.size()][];
        int width = -1;
        for (int i = 0; i < rows.size(); i++) {
            if (!(rows.get(i) instanceof List<?> row) || row.isEmpty() || row.size() > MAX_SIZE
                || (width != -1 && width != row.size())) {
                throw new IllegalArgumentException("Matrix must be rectangular, with 1 to 8 columns.");
            }
            width = row.size();
            data[i] = new Rational[width];
            for (int j = 0; j < width; j++) {
                if (!(row.get(j) instanceof Map<?, ?> cell)) {
                    throw new IllegalArgumentException("Each entry must be a rational object.");
                }
                BigInteger n = integer(cell.get("numerator"));
                BigInteger d = integer(cell.get("denominator"));
                if (d.signum() == 0) {
                    throw new IllegalArgumentException("Denominator cannot be zero.");
                }
                data[i][j] = new Rational(n, d);
            }
        }
        return new Matrix(data);
    }

    static Rational parseValue(Object input) {
        if (!(input instanceof Map<?, ?> cell)) {
            throw new IllegalArgumentException("Expected a rational object.");
        }
        BigInteger n = integer(cell.get("numerator"));
        BigInteger d = integer(cell.get("denominator"));
        if (d.signum() == 0) {
            throw new IllegalArgumentException("Denominator cannot be zero.");
        }
        return new Rational(n, d);
    }

    private static BigInteger integer(Object input) {
        if (!(input instanceof String text) || text.length() > MAX_DIGITS + 1
            || !text.matches("[+-]?[0-9]{1,24}")) {
            throw new IllegalArgumentException("Rational numerator and denominator must be integer strings of at most 24 digits.");
        }
        return new BigInteger(text);
    }

    static Value value(Rational rational) {
        return rational == null ? null : new Value(rational.getNumerator().toString(), rational.getDenominator().toString());
    }

    static Value[][] matrix(Matrix matrix) {
        Value[][] output = new Value[matrix.getRows()][matrix.getCols()];
        for (int i = 0; i < output.length; i++) {
            for (int j = 0; j < output[i].length; j++) {
                output[i][j] = value(matrix.get(i, j));
            }
        }
        return output;
    }
}
