// Convert user notation to strings without floating-point arithmetic.
export function rationalValue(raw) {
    const text = raw.trim();
    if (text.length > 24) throw new Error('Invalid rational');
    const fraction = text.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if (fraction) {
        if (/^[+-]?0+$/.test(fraction[2])) throw new Error('Zero denominator');
        return { numerator: fraction[1], denominator: fraction[2] };
    }
    const decimal = text.match(/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))$/);
    if (!decimal) throw new Error('Invalid rational');
    const digits = decimal[3] ?? decimal[4] ?? '';
    return {
        numerator:
            (decimal[1] === '-' ? '-' : '') +
            ((decimal[2] || '0') + digits).replace(/^0+(?=\d)/, ''),
        denominator: '1' + '0'.repeat(digits.length)
    };
}

export function valid(value) {
    try {
        rationalValue(value);
        return true;
    } catch {
        return false;
    }
}

export function format(value) {
    if (!value) return '';
    return value.denominator === '1' ? value.numerator : `${value.numerator}/${value.denominator}`;
}

export async function calculate(matrix, operation) {
    const response = await fetch(`/api/matrices/${operation}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matrix: matrix.map((row) => row.map(rationalValue)) })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data.success || !Array.isArray(data.steps)) throw new Error('Invalid response');
    return data;
}
