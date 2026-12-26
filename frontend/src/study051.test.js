import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createModel } from './model.js';

test('Reset can be undone until the next cell edit', () => {
    const model = createModel();
    model.navigate('reduction');
    model.cell(0, 0, '-3/4');
    model.reset();
    assert.equal(model.get().matrix[0][0], '0');
    model.undo();
    assert.equal(model.get().matrix[0][0], '-3/4');
    model.example();
    model.cell(0, 0, '7');
    model.undo();
    assert.equal(model.get().matrix[0][0], '7');
});

test('A detour to lessons preserves the last tool and both matrices', () => {
    const model = createModel();
    model.navigate('matrices', 'multiply');
    const matrix = [['1/3']];
    const unregister = model.registerWorkspace(() => ({ id: 'multiply', matrix, second: [['4']] }));
    model.navigate('reduction');
    model.finishTransfer(null);
    assert.equal(model.get().page, 'matrices');
    model.navigate('lessons');
    unregister();
    matrix[0][0] = '8';
    model.navigate('matrices');
    assert.equal(model.get().requestedOperation, 'multiply');
    assert.deepEqual(model.get().transferSeed.matrix, [['1/3']]);
    assert.deepEqual(model.get().transferSeed.second, [['4']]);
});
