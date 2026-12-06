package com.las.api.dto;

import java.util.List;

public record ReductionResponse(
    boolean success, String operation, Value[][] result, int rank, int nullity,
    List<Integer> pivotColumns, List<Step> steps
) {
    public record Value(String numerator, String denominator) {}
    public record Step(int stepNumber, String operation, int targetRow, int sourceRow,
                       int pivotColumn, Value factor, Value[][] matrixAfter) {}
}
