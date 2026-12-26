import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { planAnswers } from './answerLayout.js';
import { villageLayout } from './components/village.js';
import { MAP_ITEMS } from './components/winterMap.js';

const A = [
    [1, 2],
    [3, 4]
];
const pair = { id: 'add', matrix: A, second: A };
const matrix = { kind: 'matrix', value: A };
test('trace and system inputs stay stacked, compact pairs may share a row', () => {
    assert.equal(planAnswers(pair, [matrix], true).sideBySide, false);
    assert.equal(planAnswers({ ...pair, id: 'solve' }, [], false).sideBySide, false);
    assert.equal(planAnswers({ ...pair, id: 'compose' }, [], false).sideBySide, true);
    assert.equal(planAnswers({ ...pair, second: [[1, 2, 3, 4]] }, [], false).sideBySide, false);
});
test('keep leading answer, reserve the wide row for a long basis', () => {
    const big = { kind: 'basis', value: Array(12).fill([1, 2, 3]) };
    assert.equal(planAnswers(pair, [], true).primary, 0);
    assert.equal(planAnswers(pair, [matrix, big], true).primary, 1);
    assert.equal(planAnswers(pair, [big, matrix], true).primary, 1);
    assert.equal(planAnswers(pair, [{ kind: 'text' }, matrix], true).primary, 2);
});
test('each path starts below its door, in line with its bell', () => {
    const items = villageLayout(MAP_ITEMS);
    const svg = readFileSync(
        new URL('../public/winter/art/village/lane.svg', import.meta.url),
        'utf8'
    );
    const paths = [...svg.match(/id="walk" d="([^"]+)"/)[1].matchAll(/M([\d.]+) ([\d.]+)/g)];
    assert.equal(paths.length, 6);
    for (const [i, point] of paths.entries()) {
        const bell = items.find((x) => x.id === 'bell-' + i);
        const house = items.find((x) => x.id === 'house-' + i);
        assert.ok(Math.abs((bell.x + bell.w / 2) * 16 - Number(point[1])) < 0.1);
        assert.ok(Math.abs((house.y + (house.h * 103) / 110) * 3.65 - Number(point[2])) < 0.1);
        assert.ok(house.chimney[0] > house.x && house.chimney[0] < house.x + house.w);
    }
});
