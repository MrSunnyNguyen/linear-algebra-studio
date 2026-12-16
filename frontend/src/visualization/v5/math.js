// Visualization only: never use approximate numbers as the exact Java answer.
export const tr = (vi, en, vn) => (vi ? vn : en);
export const section = (state, label, kind) =>
    state.result?.sections.find((s) => s.label === label && (!kind || s.kind === kind))?.value;
export function number(v) {
    if (typeof v === 'object' && v !== null) return Number(v.numerator) / Number(v.denominator);
    const [a, b = '1'] = String(v).split('/');
    return Number(a) / Number(b);
}
export const vec = (v) => v.map(number);
export const mat = (a) => a.map(vec);
export const zero = (n) => Array(n).fill(0);
export const unit = (n, j) => zero(n).map((_, i) => +(i === j));
export const add = (a, b) => a.map((x, i) => x + b[i]);
export const sub = (a, b) => a.map((x, i) => x - b[i]);
export const scale = (a, k) => a.map((x) => x * k);
export const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export const mul = (a, v) => a.map((r) => dot(r, v));
export const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export const norm = (v) => Math.hypot(...v);
export const column = (a, j) => a.map((r) => r[j]);
export const safe = (v) =>
    Array.isArray(v) && v.every((x) => Number.isFinite(x) && Math.abs(x) <= 1e60);
export const drawable = (n) => n === 2 || n === 3;
export const label = (v) => v.map((x) => Number(x.toPrecision(4))).join(', ');
export function eigenpairs(state) {
    let lambda;
    const pairs = [];
    for (const s of state.result.sections) {
        if (s.label === 'eigenvalue') lambda = number(s.value);
        if (s.label === 'eigenspace' && Number.isFinite(lambda)) {
            for (const v of s.value) pairs.push({ lambda, v: vec(v) });
        }
    }
    return pairs;
}
export function isRegression(a) {
    return a.length > 0 && a.every((r) => r.length === 2 && r[0] === 1);
}
// Parse only actual RREF snapshots. No reconstructed or interpolated exact steps.
export function traceReductions(trace = '') {
    const groups = [];
    let group = null,
        pending = null,
        rows = [],
        divider = -1;
    const flush = () => {
        if (group && pending && rows.length) group.push({ ...pending, matrixAfter: rows, divider });
        rows = [];
        divider = -1;
        pending = null;
    };
    for (const raw of trace.split('\n')) {
        const line = raw.trim();
        if (/^=+\s*RREF\s*=+$/.test(line)) {
            flush();
            group = [];
            groups.push(group);
            continue;
        }
        if (!group) continue;
        if (/^=+/.test(line)) {
            flush();
            group = null;
            continue;
        }
        if (line === 'Initial matrix:') {
            flush();
            pending = { operation: 'INITIAL', targetRow: -1, sourceRow: -1, pivotColumn: -1 };
            continue;
        }
        const swap = line.match(/^Swap R(\d+)\s*<->\s*R(\d+)$/);
        const change = line.match(
            /^R(\d+)\s*=\s*R\d+\s*([/-])\s*(?:\([^)]*\)R(\d+)|-?\d+(?:\/\d+)?)$/
        );
        if (swap || change) {
            flush();
            pending = {
                raw: line,
                operation: swap ? 'SWAP' : change[2] === '/' ? 'SCALE' : 'REPLACE',
                targetRow: Number((swap || change)[1]),
                sourceRow: swap
                    ? Number(swap[2])
                    : change[3] === undefined
                      ? -1
                      : Number(change[3]),
                pivotColumn: -1
            };
            continue;
        }
        const row = line.match(/^\[\s*([-\d/\s|]+)\]$/);
        if (row && pending) {
            const tokens = row[1].trim().split(/\s+/);
            if (tokens.includes('|')) divider = tokens.indexOf('|');
            rows.push(tokens.filter((x) => x !== '|'));
        } else if (line) {
            flush();
        }
    }
    flush();
    // Reject partial/malformed groups rather than invent missing frames.
    return groups.filter(
        (g) =>
            g.length &&
            g[0].operation === 'INITIAL' &&
            g.every(
                (s) =>
                    s.matrixAfter.length === g[0].matrixAfter.length &&
                    s.matrixAfter.every((r) => r.length === g[0].matrixAfter[0].length)
            )
    );
}
export function category(id, geometryAvailable) {
    if (!geometryAvailable) return 'algebra';
    if (
        [
            'transform',
            'vector-add',
            'vector-subtract',
            'vector-scale',
            'dot',
            'cross',
            'span'
        ].includes(id)
    )
        return 'geometry';
    return 'both';
}
