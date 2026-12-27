import CoordinateScene from './visualization/v5/CoordinateScene.jsx';
import React from 'react';
import { VectorText } from './components/VectorSymbol.jsx';
import { rationalValue, valid } from './api.js';

const number = (raw) => {
    const { numerator, denominator } = rationalValue(raw);
    return Number(numerator) / Number(denominator);
};
const sum = (a, b) => a.map((x, i) => x + b[i]);
const point = (a) => '(' + a.join(', ') + ')';

export default function VectorSketch({ vi, inputs, dot = false, onExampleChange }) {
    const [flip, setFlip] = React.useState(false);
    const [square, setSquare] = React.useState(false);

    if (inputs && inputs.some((row) => !row || row.length !== 2 || !row.every(valid))) return null;
    const [u, v] = inputs
        ? inputs.map((row) => row.map(number))
        : [[3, 1], square ? [-1, 3] : [-1, 2]];
    const total = sum(u, v);
    const origin = [0, 0];
    const [a, b] = flip ? [v, u] : [u, v];
    const coords = [origin, u, v, ...(dot ? [] : [total])];
    const bounds = (i) => {
        const values = coords.map((p) => p[i]);
        return [Math.min(...values), Math.max(...values)];
    };
    const [l, r] = bounds(0),
        [low, high] = bounds(1);
    const k = r === l && high === low ? 32 : Math.min(320 / (r - l), 190 / (high - low));
    const colors = ['var(--blue)', 'var(--las-v)', 'var(--teal)'];
    const segment = (from, to, i, dashed = false) => ({ from, to, color: colors[i], dashed });
    const vectors = [
        ...(dot
            ? []
            : [
                  segment(origin, b, flip ? 0 : 1, true),
                  segment(b, total, flip ? 1 : 0, true),
                  segment(origin, total, 2)
              ]),
        segment(origin, a, flip ? 1 : 0),
        segment(dot ? origin : a, dot ? b : total, flip ? 0 : 1)
    ];
    const text = (en, vn) => (vi ? vn : en);
    const title = dot
        ? text('The dot product', 'Tích vô hướng')
        : text('Two paths, one endpoint', 'Hai đường đi, một điểm đến');
    const labels = inputs || [u, v];
    return (
        <div className="las-sketch">
            <CoordinateScene vi={vi} centered vectors={vectors} title={title}>
                {(project) => {
                    const [tx, ty] = project(total);
                    return (
                        !dot && (
                            <g fill="var(--teal)">
                                <polygon
                                    points={[origin, u, total, v]
                                        .map((p) => project(p).join(','))
                                        .join(' ')}
                                    opacity=".09"
                                />
                                {!inputs && (
                                    <text x={tx} y={ty - 14} fontSize="16" textAnchor="middle">
                                        {point(total)}
                                    </text>
                                )}
                            </g>
                        )
                    );
                }}
            </CoordinateScene>
            <div className="las-key">
                <span>
                    <VectorText value="@v(u)" /> = {point(labels[0])}
                </span>
                <span>
                    <VectorText value="@v(v)" /> = {point(labels[1])}
                </span>
            </div>
            {!inputs && (
                <strong aria-live="polite">
                    <VectorText value={flip ? '@v(v) + @v(u)' : '@v(u) + @v(v)'} /> = {point(total)}
                </strong>
            )}
            {inputs && !dot && (
                <strong>
                    <VectorText value="@v(u) + @v(v) = @v(v) + @v(u)" />
                </strong>
            )}
            {inputs && coords.some((p) => Math.hypot(...p) > 0 && Math.hypot(...p) * k < 1) && (
                <p>
                    {text(
                        'An arrow is too short to draw at this scale.',
                        'Có mũi tên quá ngắn để hiển thị ở tỉ lệ này.'
                    )}
                </p>
            )}
            {inputs && (u.every((x) => !x) || v.every((x) => !x)) && (
                <p>
                    {text(
                        'A zero vector has no visible arrow.',
                        'Vector 0 có độ dài bằng 0 nên không hiện mũi tên.'
                    )}
                </p>
            )}
            {inputs && (
                <p>
                    {dot
                        ? text(
                              'Try (3, 1) and (−1, 3). Their dot product is 0, so these nonzero vectors meet at a right angle.',
                              'Thử (3, 1) và (−1, 3). Tích vô hướng bằng 0 nên hai vector khác 0 này vuông góc.'
                          )
                        : text(
                              'Follow the solid arrows. Swap the order and compare the endpoint with the dashed path.',
                              'Đi theo hai mũi tên liền nét. Đổi thứ tự rồi so sánh điểm đến với đường nét đứt.'
                          )}
                </p>
            )}
            <div className="las-tools">
                {!dot && (
                    <button type="button" onClick={() => setFlip(!flip)}>
                        {text('Swap order', 'Đổi thứ tự')}
                    </button>
                )}
                {!inputs && (
                    <button
                        type="button"
                        onClick={() => {
                            setSquare(!square);
                            onExampleChange?.(!square);
                        }}
                    >
                        {square
                            ? text('Reset example', 'Ví dụ ban đầu')
                            : text('Try perpendicular vectors', 'Thử hai vector vuông góc')}
                    </button>
                )}
            </div>
            {!inputs && square && (
                <p>
                    {text('Perpendicular vectors', 'Hai vector vuông góc')} ·{' '}
                    <VectorText value="@v(u) · @v(v)" /> = 3(−1) + 1(3) = 0
                </p>
            )}
        </div>
    );
}
