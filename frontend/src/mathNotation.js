// Mathematical notation shared by all learning components.

import { format } from './api.js';

export function formatMathNotation(value) {
    return String(value)
        .replace(/\blambda\b/g, 'λ')
        .replace(/\bLambda\b/g, 'Λ')
        .replace(/\+\/-/g, '±')
        .replace(/\^2\b/g, '²')
        .replace(/\^3\b/g, '³');
}

// Convert zero-based row indices to mathematical row labels.

function rowLabel(index) {
    return `R${index + 1}`;
}

// Simplify coefficients without changing their exact values.

function coefficientLabel(value) {
    const text = (typeof value === 'object' ? format(value) : String(value))
        .trim()
        .replace(/−/g, '-');

    if (text === '1') {
        return '';
    }

    if (text === '-1') {
        return '-';
    }

    return text;
}

// Row swap: Ri ↔ Rj

export function formatRowSwap(firstRow, secondRow) {
    return `${rowLabel(firstRow)} ↔ ${rowLabel(secondRow)}`;
}

// Row scaling: kRi → Ri

export function formatRowScale(targetRow, factor) {
    const row = rowLabel(targetRow);
    const coefficient = coefficientLabel(factor);

    return `${coefficient}${row} → ${row}`;
}

// Row replacement: kRi + Rj → Rj

export function formatRowReplacement(sourceRow, targetRow, factor) {
    const source = rowLabel(sourceRow);
    const target = rowLabel(targetRow);
    const coefficient = coefficientLabel(factor);

    return `${coefficient}${source} + ${target} → ${target}`;
}


// Return the exact opposite of a rational number.

function negateRational(value) {
    const text = String(value).trim();

    if (text === '0') {
        return '0';
    }

    return text.startsWith('-')
        ? text.slice(1)
        : `-${text}`;
}

// Return the exact reciprocal of a rational number.

function reciprocalRational(value) {
    const text = String(value).trim();
    const negative = text.startsWith('-');
    const unsigned = negative ? text.slice(1) : text;

    const [numerator, denominator = '1'] = unsigned.split('/');

    if (numerator === '0') {
        throw new Error('Cannot divide by zero.');
    }

    const result = numerator === '1'
        ? denominator
        : `${denominator}/${numerator}`;

    return negative ? `-${result}` : result;
}

// Convert Java row-operation traces to shared mathematical notation.

export function formatRowTrace(value) {
    const line = String(value).trim();

    // Row swap
    const swap = line.match(
        /^Swap R(\d+)\s*<->\s*R(\d+)$/
    );

    if (swap) {
        return formatRowSwap(
            Number(swap[1]),
            Number(swap[2])
        );
    }

    // Row scaling
    const scale = line.match(
        /^R(\d+)\s*=\s*R(\d+)\s*\/\s*(-?\d+(?:\/\d+)?)$/
    );

    if (scale && scale[1] === scale[2]) {
        return formatRowScale(
            Number(scale[1]),
            reciprocalRational(scale[3])
        );
    }

    // Row replacement
    const replace = line.match(
        /^R(\d+)\s*=\s*R(\d+)\s*-\s*\((-?\d+(?:\/\d+)?)\)\s*R(\d+)$/
    );

    if (replace && replace[1] === replace[2]) {
        return formatRowReplacement(
            Number(replace[4]),
            Number(replace[1]),
            negateRational(replace[3])
        );
    }

    // Preserve unrelated or unrecognized trace messages.
    return line;
}
