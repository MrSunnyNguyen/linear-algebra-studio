import test from 'node:test';
import assert from 'node:assert/strict';
import { overviewExamples, regressionPoints, rowSystem, reducedSecond, rectangle } from './overviewExamples.js';
import { operations } from './catalog.js';
import { createModel } from './model.js';

const e = id => overviewExamples.find(example => example.id === id);
const numeric = values => values.map(row => row.map(Number));

test('overview questions, bilingual CTAs and operation routing are valid', () => {
    assert.equal(overviewExamples.length, 9);
    for (const slide of overviewExamples) {
        assert.ok(slide.en[0].endsWith('?') && slide.vi[0].endsWith('?'));
        assert.ok(slide.en[2] && slide.vi[2]);
        if (slide.page !== 'reduction')
            assert.ok(operations.some(op => op.group === slide.page && op.id === slide.operation), slide.id);
        const model = createModel();
        model.navigate(slide.page, slide.operation, slide.seed);
        assert.equal(model.get().page, slide.page);
        assert.equal(model.get().requestedOperation, slide.operation);
        assert.deepEqual(model.get().transferSeed, slide.seed);
        if (slide.page === 'reduction') assert.deepEqual(model.get().matrix, slide.seed.matrix);
        assert.notEqual(model.get().transferSeed.matrix, slide.seed.matrix);
    }
});

test('row reduction illustration has three equations in four variables', () => {
    assert.equal(rowSystem.length, 3);
    assert.ok(rowSystem.every(row => row.length === 5));
    assert.deepEqual(reducedSecond, [0,1,3,1,1]);
});

test('regression residuals are orthogonal to both design columns', () => {
    const residual = regressionPoints.map(([x,y]) => 5*y-5*x-7);
    assert.equal(residual.reduce((s,r)=>s+r,0), 0);
    assert.equal(residual.reduce((s,r,i)=>s+r*regressionPoints[i][0],0), 0);
    assert.deepEqual(numeric(e('regression').seed.matrix), regressionPoints.map(([x])=>[1,x]));
});

test('matrix product and eigenvector diagrams match the example matrices', () => {
    const A = numeric(e('product').seed.matrix);
    const transform = ([x,y]) => A.map(([a,b])=>a*x+b*y);
    assert.deepEqual(rectangle.map(transform), [[0,0],[2,0],[3,2],[1,2]]);
    assert.deepEqual(transform([1,1]), [2,2]);
    assert.deepEqual(transform([0,1]), [1,2]);
    assert.deepEqual(e('eigen').seed.matrix, e('product').seed.matrix);
});

test('polynomial coefficient addition represents the sum of the curves', () => {
    const p = numeric(e('polynomial').seed.matrix)[0];
    const q = numeric(e('polynomial').seed.second)[0];
    assert.deepEqual(p.map((v,i)=>v+q[i]), [1,2,1]);
});
