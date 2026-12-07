import test from 'node:test';
import assert from 'node:assert/strict';
import { rationalValue, valid } from './api.js';
test('exact decimal conversion without Number', () => {
    assert.deepEqual(rationalValue('-0.125'), { numerator: '-125', denominator: '1000' });
    assert.deepEqual(rationalValue('9007199254740993'), {
        numerator: '9007199254740993',
        denominator: '1'
    });
    assert.deepEqual(rationalValue('1/3'), { numerator: '1', denominator: '3' });
});
test('reject unsupported or dangerous input', () => {
    for (const value of ['', '1/0', '1/00', 'abc', '1e100000000', '1/2/3', '1'.repeat(25)])
        assert.equal(valid(value), false);
});
