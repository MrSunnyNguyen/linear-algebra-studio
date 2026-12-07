// Display-only interpolation. Java response remains the authority for exact values.
import { rationalValue, format } from '../api.js';
export const clamp = (x) => Math.max(0, Math.min(1, x));
export function number(value) {
    const r = typeof value === 'object' ? value : rationalValue(String(value));
    return Number(r.numerator) / Number(r.denominator);
}
export const exact = (v) => (typeof v === 'object' ? format(v) : String(v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const interpolate = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const coordinates = (v) => v.map((x) => Number(x.toPrecision(5))).join(', ');
export const multiply = (a, v) => a.map((r) => r.reduce((sum, x, i) => sum + x * v[i], 0));
export const identity = (n) =>
    Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
export function matrixAt(a, t) {
    t = clamp(t);
    const n = a.length;
    // Only the canonical quarter/half-turn presets have a unique chosen angle here.
    if (
        n === 2 &&
        a[0].length === 2 &&
        a[0][0] === a[1][1] &&
        a[0][1] === -a[1][0] &&
        [
            [0, 1],
            [0, -1],
            [-1, 0],
            [1, 0]
        ].some(([c, s]) => a[0][0] === c && a[1][0] === s)
    ) {
        if (t === 1) return a;
        const angle = Math.atan2(a[1][0], a[0][0]) * t;
        return [
            [Math.cos(angle), -Math.sin(angle)],
            [Math.sin(angle), Math.cos(angle)]
        ];
    }
    return identity(n).map((r, i) => interpolate(r, a[i], t));
}
export function matrixPath(a) {
    return a.length === 2 &&
        a[0].length === 2 &&
        a[0][0] === a[1][1] &&
        a[0][1] === -a[1][0] &&
        [
            [0, 1],
            [0, -1],
            [-1, 0],
            [1, 0]
        ].some(([c, s]) => a[0][0] === c && a[1][0] === s)
        ? 'rotation'
        : 'linear';
}
export function reductionFrame(steps, t) {
    const last = steps.length - 1,
        p = clamp(t) * last;
    const index = Math.min(last, Math.floor(p));
    const next = Math.min(last, index + 1);
    return {
        index,
        next,
        progress: p - index,
        before: steps[index].matrixAfter,
        after: steps[next].matrixAfter,
        operation: steps[next]
    };
}
export function resultReveal(rows, t) {
    const count = rows.reduce((sum, r) => sum + r.length, 0);
    return Math.min(count, Math.floor(clamp(t) * count + 1e-9));
}
export function project3(v, yaw, pitch) {
    const [x, y, z = 0] = v,
        c = Math.cos(yaw),
        s = Math.sin(yaw),
        cp = Math.cos(pitch),
        sp = Math.sin(pitch);
    const horizontal = x * c - z * s,
        depth = x * s + z * c;
    return [horizontal, y * cp - depth * sp, y * sp + depth * cp];
}
