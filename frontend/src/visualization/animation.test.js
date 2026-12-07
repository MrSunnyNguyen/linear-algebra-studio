import test from 'node:test';
import assert from 'node:assert/strict';
import {
    matrixAt,
    matrixPath,
    multiply,
    project3,
    reductionFrame,
    resultReveal,
    interpolate
} from './animation.js';
const approx = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
test('rotation uses angular path, including half-turn without collapse', () => {
    const r = [
            [0, -1],
            [1, 0]
        ],
        v = [1, 2];
    assert.equal(matrixPath(r), 'rotation');
    assert.deepEqual(multiply(matrixAt(r, 1), v), [-2, 1]);
    const mid = multiply(matrixAt(r, 0.5), v);
    approx(Math.hypot(...mid), Math.hypot(...v));
    const half = matrixAt(
        [
            [-1, 0],
            [0, -1]
        ],
        0.5
    );
    approx(half[0][0], 0);
    approx(half[1][0], 1);
});
test('general path has correct endpoints and shear midpoint', () => {
    const a = [
        [1, 1],
        [0, 1]
    ];
    assert.deepEqual(matrixAt(a, 0), [
        [1, 0],
        [0, 1]
    ]);
    assert.deepEqual(matrixAt(a, 1), a);
    assert.deepEqual(multiply(matrixAt(a, 0.5), [1, 2]), [2, 2]);
    assert.deepEqual(interpolate([1, 2], [3, 4], 0.5), [2, 3]);
});
test('camera projection does not mutate or change 3D length', () => {
    const v = [2, 3, 4];
    const p = project3(v, 0.7, 0.5);
    approx(Math.hypot(...v), Math.hypot(...p));
    assert.deepEqual(v, [2, 3, 4]);
});
test('row timeline uses only recorded snapshots', () => {
    const s = [{ matrixAfter: [[1, 2]] }, { matrixAfter: [[1, 0]] }, { matrixAfter: [[0, 0]] }];
    assert.equal(reductionFrame(s, 0.5).before, s[1].matrixAfter);
    assert.equal(reductionFrame(s, 1).after, s[2].matrixAfter);
    assert.equal(reductionFrame(s, 0).before, s[0].matrixAfter);
    assert.equal(
        resultReveal(
            [
                [1, 2],
                [3, 4]
            ],
            0.5
        ),
        2
    );
    assert.equal(
        resultReveal(
            [
                [1, 2],
                [3, 4]
            ],
            1
        ),
        4
    );
});
