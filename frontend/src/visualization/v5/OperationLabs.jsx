import React from 'react';
import { MathMatrix, MathLine, Fraction } from '../../Learning.jsx';
import { formatRowSwap, formatRowScale, formatRowReplacement } from '../../mathNotation.js';
import CoordinateScene, { palette } from './CoordinateScene.jsx';
import Playback from './Playback.jsx';
import VectorSymbol, { VectorText } from '../../components/VectorSymbol.jsx';

import {
    tr,
    section,
    vec,
    mat,
    zero,
    scale,
    add,
    sub,
    dot,
    mix,
    drawable,
    safe,
    number
} from './math.js';

export const vectorOps = ['vector-add', 'vector-subtract', 'vector-scale', 'dot', 'cross'];
export const entryOps = [
    'add',
    'subtract',
    'scale',
    'transpose',
    'identity',
    'zero',
    'multiply',
    'compose',
    'matrix-space',
    'transform-batch'
];
export const rowOps = ['row-swap', 'row-scale', 'row-replace'];
const [blue, teal, orange, purple] = palette;
export function VectorLab({ op, state, vi }) {
    const u = vec(state.matrix[0]),
        v = state.second ? vec(state.second[0]) : null,
        n = u.length;
    const raw = section(state, 'result'),
        result = op.id === 'dot' ? null : vec(raw);
    if (!drawable(n) || ![u, ...(v ? [v] : []), ...(result ? [result] : [])].every(safe))
        return null;
    const projection = op.id === 'dot' && dot(u, u) > 0 ? scale(u, dot(u, v) / dot(u, u)) : null;
    return (
        <>
            <h3>{tr(vi, 'Vector geometry', 'Hình học vector')}</h3>
            <Playback vi={vi}>
                {({ t, compare, labels }) => {
                    let arrows = [{ to: u, name: 'u', color: blue }],
                        segments = [];
                    if (v) arrows.push({ to: v, name: 'v', color: purple, opacity: 0.65 });
                    if (op.id === 'vector-add' || op.id === 'vector-subtract') {
                        const w = op.id === 'vector-add' ? v : scale(v, -1);
                        arrows.push(
                            {
                                from: u,
                                to: add(u, scale(w, t)),
                                name: op.id === 'vector-add' ? 'v' : '−v',
                                color: orange
                            },
                            { to: mix(u, result, t), name: 'result', color: teal }
                        );
                    } else if (op.id === 'vector-scale')
                        arrows.push({ to: mix(u, result, t), name: 'ku', color: teal });
                    else if (op.id === 'cross')
                        arrows.push({ to: scale(result, t), name: 'u × v', color: teal });
                    else if (projection) {
                        arrows.push({ to: mix(v, projection, t), name: 'projection', color: teal });
                        segments.push({ a: v, b: projection, color: orange, dashed: true });
                    }
                    if (compare && result)
                        arrows.push({
                            to: result,
                            name: 'final',
                            color: teal,
                            dashed: true,
                            opacity: 0.45
                        });
                    return (
                        <CoordinateScene
                            vi={vi}
                            dim={n}
                            title={op[vi ? 'vi' : 'en']}
                            labels={labels}
                            vectors={arrows}
                            segments={segments}
                            extentPoints={[
                                u,
                                ...(v ? [v] : []),
                                ...(result ? [result] : []),
                                ...(projection ? [projection] : [])
                            ]}
                        />
                    );
                }}
            </Playback>
            {op.id === 'dot' && (
                <p>
                    <VectorText value={'@v(u) \u00B7 @v(v) = '} />
                    <Fraction value={raw} /> ·{' '}
                    <VectorText value={tr(
                        vi,
                        'Projection is onto the line spanned by @v(u) (when @v(u) ≠ 0).',
                        'Chiếu lên đường thẳng sinh bởi @v(u) (khi @v(u) ≠ 0).'
                    )} />
                </p>
            )}
            {op.id === 'cross' && (
                <p>
                    {tr(
                        vi,
                        'The cross product is perpendicular to both input vectors; parallel inputs give zero.',
                        'Tích có hướng vuông góc với cả hai vector đầu vào; hai vector song song cho kết quả 0.'
                    )}
                </p>
            )}
        </>
    );
}

// Reveal exact Java cells with their defining formula, not simulated arithmetic.
export function MatrixEntriesLab({ op, state, vi }) {
    const result = section(state, 'result', 'matrix'),
        a = state.matrix,
        b = state.second,
        id = op.id;
    if (!result?.length || !result[0].length) return null;
    const cols = result[0].length,
        count = result.length * cols;
    const formula = (i, j) => {
        const lhs = `C[${i + 1},${j + 1}]`;
        let expr;
        if (['multiply', 'compose', 'transform-batch'].includes(id))
            expr = a[i].map((x, k) => `(${x}) × (${b[k][j]})`).join(' + ');
        else if (id === 'transpose') expr = `A[${j + 1},${i + 1}] = ${a[j][i]}`;
        else if (id === 'scale') expr = `(${state.scalar}) × (${a[i][j]})`;
        else if (id === 'identity') expr = i === j ? '1' : '0';
        else if (id === 'zero') expr = '0';
        else expr = `(${a[i][j]}) ${id === 'subtract' ? '−' : '+'} (${b[i][j]})`;
        const r = result[i][j],
            value =
                typeof r === 'object'
                    ? r.denominator === '1'
                        ? r.numerator
                        : `${r.numerator}/${r.denominator}`
                    : String(r);
        return `${lhs} = ${expr} = ${value}`;
    };
    return (
        <>
            <h3>{tr(vi, 'How each entry is obtained', 'Cách tính từng phần tử')}</h3>
            <Playback vi={vi} count={count} duration={Math.min(15000, count * 900 + 1000)}>
                {({ index }) => {
                    const current = Math.max(0, index - 1),
                        i = Math.floor(current / cols),
                        j = current % cols;
                    return (
                        <div className="v5-reduction-layout">
                            <div className="v5-stage">
                                <span className="section-kicker">A{b ? ' / B' : ''}</span>
                                <MathMatrix rows={a} />
                                {b && <MathMatrix rows={b} />}
                            </div>
                            <div className="v5-stage">
                                <span className="section-kicker">C</span>
                                <div
                                    className="v5-cell-grid"
                                    style={{
                                        gridTemplateColumns: `repeat(${cols},minmax(28px,1fr))`
                                    }}
                                >
                                    {result.flatMap((row, r) =>
                                        row.map((x, c) => (
                                            <span
                                                key={`${r}-${c}`}
                                                className={
                                                    index > 0 && r === i && c === j
                                                        ? 'v5-cell-active'
                                                        : ''
                                                }
                                            >
                                                {r * cols + c < index ? (
                                                    <Fraction value={x} />
                                                ) : (
                                                    '·'
                                                )}
                                            </span>
                                        ))
                                    )}
                                </div>
                                <div className="operation-label">
                                    <MathLine
                                        value={
                                            index
                                                ? formula(i, j)
                                                : tr(
                                                      vi,
                                                      'Start with the given data',
                                                      'Bắt đầu từ dữ liệu đề bài'
                                                  )
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    );
                }}
            </Playback>
        </>
    );
}
export function ElementaryRowLab({ op, state, vi }) {
    const target = number(state.second[0][0]) - 1,
        source = state.second[0].length > 1 ? number(state.second[0][1]) - 1 : -1;
    const kind = op.id === 'row-swap' ? 'SWAP' : op.id === 'row-scale' ? 'SCALE' : 'REPLACE';
    const notation =
        kind === 'SWAP'
            ? formatRowSwap(target, source)
            : kind === 'SCALE'
              ? formatRowScale(target, state.scalar)
              : formatRowReplacement(source, target, state.scalar);
    return (
        <>
            <h3>{tr(vi, 'Elementary row operation', 'Phép biến đổi hàng sơ cấp')}</h3>
            <Playback vi={vi} count={1}>
                {({ index }) => (
                    <div className="v5-reduction-layout">
                        <div className="v5-stage">
                            <MathMatrix rows={state.matrix} />
                        </div>
                        <div className="v5-stage">
                            <div className="operation-label">
                                <MathLine value={notation} />
                            </div>
                            <MathMatrix
                                rows={index ? section(state, 'result') : state.matrix}
                                step={
                                    index
                                        ? {
                                              targetRow: target,
                                              sourceRow: source,
                                              operation: kind,
                                              pivotColumn: -1
                                          }
                                        : null
                                }
                            />
                        </div>
                    </div>
                )}
            </Playback>
        </>
    );
}
