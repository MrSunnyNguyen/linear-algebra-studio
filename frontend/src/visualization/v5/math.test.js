import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
    number,
    vec,
    mat,
    add,
    scale,
    dot,
    mul,
    traceReductions,
    eigenpairs,
    section,
    column,
    isRegression
} from './math.js';
const fixture = (op) => ({
    result: JSON.parse(
        readFileSync(new URL(`./fixtures/las05-${op}.json`, import.meta.url), 'utf8')
    )
});
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
const nearVec = (a, b) => {
    assert.equal(a.length, b.length);
    a.forEach((x, i) => near(x, b[i]));
};
test('parse rational numbers for display', () => {
    near(number('-2/3'), -2 / 3);
    near(number({ numerator: '7', denominator: '6' }), 7 / 6);
});
test('read every actual reduction sequence from Java', () => {
    for (const [op, counts] of Object.entries({
        spaces: [2, 2, 2],
        eigen: [3, 3],
        'least-squares': [5],
        cr: [2, 1, 1],
        inverse: [4],
        solve: [2]
    }))
        assert.deepEqual(
            traceReductions(fixture(op).result.trace).map((g) => g.length),
            counts
        );
});
test('read augmented divider and final inverse', () => {
    const s = fixture('inverse'),
        g = traceReductions(s.result.trace)[0];
    assert.equal(g[0].divider, 2);
    assert.deepEqual(g.at(-1).matrixAfter, [
        ['1', '0', '-2', '1'],
        ['0', '1', '3/2', '-1/2']
    ]);
});
test('negative pivot and replacement trace stay exact', () => {
    const g = traceReductions(fixture('eigen').result.trace)[0];
    assert.equal(g[1].raw, 'R0 = R0 / -1');
    assert.equal(g[2].raw, 'R1 = R1 - (1)R0');
    assert.deepEqual(g.at(-1).matrixAfter, [
        ['1', '-2'],
        ['0', '0']
    ]);
});
test('eigenvectors are paired with their own eigenvalue', () => {
    const a = [
            [4, 2],
            [1, 3]
        ],
        p = eigenpairs(fixture('eigen'));
    assert.deepEqual(
        p.map((e) => e.lambda),
        [5, 2]
    );
    p.forEach((e) => nearVec(mul(a, e.v), scale(e.v, e.lambda)));
});
test('fundamental spaces: adding a null vector leaves Ax unchanged', () => {
    const a = [
            [1, 2],
            [2, 4]
        ],
        s = fixture('spaces'),
        r = vec(section(s, 'rowSpace')[0]),
        n = vec(section(s, 'kernel')[0]),
        c = vec(section(s, 'columnSpace')[0]),
        l = vec(section(s, 'leftNullSpace')[0]);
    near(dot(r, n), 0);
    near(dot(c, l), 0);
    nearVec(mul(a, add(r, scale(n, 3))), mul(a, r));
});
test('least-squares result and orthogonal residual', () => {
    const s = fixture('least-squares'),
        a = [
            [1, 0],
            [1, 1],
            [1, 2]
        ],
        b = [1, 2, 2],
        x = vec(section(s, 'particular')),
        f = vec(section(s, 'fitted')),
        r = vec(section(s, 'residual'));
    assert.ok(isRegression(a));
    assert.ok(
        !isRegression([
            [2, 1],
            [3, 1]
        ])
    );
    nearVec(mul(a, x), f);
    nearVec(add(f, r), b);
    a[0].forEach((_, j) => near(dot(column(a, j), r), 0));
});
test('CR reconstructs every column', () => {
    const s = fixture('cr'),
        c = mat(section(s, 'C')),
        r = mat(section(s, 'R')),
        a = mat(section(s, 'reconstructed'));
    r[0].forEach((_, j) => nearVec(mul(c, column(r, j)), column(a, j)));
});
test('inverse undoes forward transformation', () => {
    const s = fixture('inverse'),
        a = [
            [1, 2],
            [3, 4]
        ],
        inverse = mat(section(s, 'result'));
    nearVec(mul(inverse, mul(a, [2, 3])), [2, 3]);
});
test('particular + kernel is a valid solution', () => {
    const s = fixture('solve'),
        a = [
            [1, 2],
            [2, 4]
        ],
        x = vec(section(s, 'particular')),
        k = vec(section(s, 'kernel')[0]);
    nearVec(mul(a, add(x, scale(k, -2))), [1, 2]);
});
test('unrelated trace does not fabricate row operations', () => {
    assert.deepEqual(traceReductions('C[1,1] = 1 + 2 = 3'), []);
});
