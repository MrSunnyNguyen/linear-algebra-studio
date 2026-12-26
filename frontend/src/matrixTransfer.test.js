import assert from 'node:assert/strict';
import { createModel } from './model.js';
import { transferChoices } from './matrixTransfer.js';
import { operations } from './catalog.js';
import { DEADLINE, END } from './components/winterTime.js';
assert.equal(new Date(DEADLINE).toISOString(), '2026-12-22T10:00:00.000Z');
assert.ok(END > DEADLINE);
const op = (id) => operations.find((o) => o.id === id);
const current = [
    ['123', '1/2'],
    ['0', '-3']
];
const second = [
    ['4', '5'],
    ['6', '7']
];
const one = { ...op('transpose'), matrix: current };
const two = { ...op('add'), matrix: current, second };
const choice = (src, dst, id) => transferChoices(src, dst, true).find((c) => c.id === id);
assert.deepEqual(choice(one, op('add'), 'A').matrix, current);
assert.deepEqual(choice(one, op('add'), 'toB').second, current);
assert.deepEqual(choice(two, op('transpose'), 'B').matrix, second);
assert.deepEqual(choice(two, op('add'), 'both').second, second);
let cp = choice(one, op('add'), 'A').matrix;
cp[0][0] = 'mutated';
assert.equal(current[0][0], '123');
assert.equal(choice(one, op('dot'), 'A'), undefined);
const actualNow = Date.now;
Date.now = () => DEADLINE + 1000;
const model = createModel();
model.navigate('matrices', 'transpose');
assert.equal(model.get().page, 'matrices');
const unreg = model.registerWorkspace(() => one);
model.navigate('matrices', 'add');
assert.ok(model.get().transfer);
model.finishTransfer(null);
assert.equal(model.get().requestedOperation, 'transpose');
model.navigate('matrices', 'add');
model.finishTransfer('toB');
assert.equal(model.get().requestedOperation, 'add');
assert.deepEqual(model.get().transferSeed.second, current);
unreg();
model.registerWorkspace(() => two);
model.navigate('reduction');
model.finishTransfer('B');
assert.deepEqual(model.get().matrix, second);
model.cell(0, 0, '5/7');
model.navigate('matrices', 'add');
model.finishTransfer('toB');
assert.equal(model.get().transferSeed.second[0][0], '5/7');
Date.now = actualNow;
console.log(
    'PASS: release time and matrix transfer flows, including cancellation, exact fractions, copy isolation and vector safety.'
);
