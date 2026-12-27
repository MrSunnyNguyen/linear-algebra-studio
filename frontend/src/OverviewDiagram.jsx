import React from 'react';
import { rectangle, regressionPoints, rowSystem, reducedSecond } from './overviewExamples.js';

const blue = 'var(--blue)',
    teal = 'var(--teal)',
    orange = 'var(--las-v)';
const ink = 'var(--text)',
    muted = 'var(--muted)',
    grid = 'var(--border)';
const W = 420,
    H = 270;
const origin = [0, 0];

function Frame({ title, children }) {
    return (
        <svg
            className="sketchbook overview-diagram"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={title}
        >
            <title>{title}</title>
            {children}
        </svg>
    );
}
function Text({ x, y, color = ink, size = 13, anchor = 'start', children, ...props }) {
    return (
        <text x={x} y={y} fill={color} fontSize={size} textAnchor={anchor} {...props}>
            {children}
        </text>
    );
}

// One coordinate scale for both axes, so angles and proportions remain true.
function Plot({ title, x = [-2, 5], y = [-2, 5], children, legend, equal = true }) {
    const sx = 350 / (x[1] - x[0]),
        sy = 198 / (y[1] - y[0]);
    const kx = equal ? Math.min(sx, sy) : sx,
        ky = equal ? kx : sy;
    const left = (W - (x[1] - x[0]) * kx) / 2;
    const top = 15 + (198 - (y[1] - y[0]) * ky) / 2;
    const right = left + (x[1] - x[0]) * kx,
        bottom = top + (y[1] - y[0]) * ky;
    const project = ([a, b]) => [left + (a - x[0]) * kx, bottom - (b - y[0]) * ky];
    const values = ([min, max]) =>
        Array.from({ length: Math.floor(max) - Math.ceil(min) + 1 }, (_, i) => Math.ceil(min) + i);
    const xs = values(x),
        ys = values(y);
    const axisX = Math.max(x[0], Math.min(0, x[1])),
        axisY = Math.max(y[0], Math.min(0, y[1]));
    return (
        <Frame title={title}>
            <g stroke={grid} strokeWidth="1" opacity=".65">
                {xs.map((a) => (
                    <line
                        key={'x' + a}
                        x1={project([a, 0])[0]}
                        y1={top}
                        x2={project([a, 0])[0]}
                        y2={bottom}
                    />
                ))}
                {ys.map((b) => (
                    <line
                        key={'y' + b}
                        x1={left}
                        y1={project([0, b])[1]}
                        x2={right}
                        y2={project([0, b])[1]}
                    />
                ))}
            </g>
            <g stroke={muted} strokeWidth="1.25">
                <line
                    x1={left}
                    y1={project([0, axisY])[1]}
                    x2={right}
                    y2={project([0, axisY])[1]}
                />
                <line
                    x1={project([axisX, 0])[0]}
                    y1={top}
                    x2={project([axisX, 0])[0]}
                    y2={bottom}
                />
            </g>
            {xs
                .filter((a) => a !== 0)
                .map((a) => (
                    <Text
                        key={'xt' + a}
                        x={project([a, axisY])[0]}
                        y={Math.min(bottom + 13, project([0, axisY])[1] + 14)}
                        color={muted}
                        size={10}
                        anchor="middle"
                    >
                        {a}
                    </Text>
                ))}
            {ys
                .filter((b) => b !== 0)
                .map((b) => (
                    <Text
                        key={'yt' + b}
                        x={project([axisX, 0])[0] - 6}
                        y={project([0, b])[1] + 3}
                        color={muted}
                        size={10}
                        anchor="end"
                    >
                        {b}
                    </Text>
                ))}
            {children(project)}
            {legend}
        </Frame>
    );
}

function Segment({ project, from, to, color, dashed = false, width = 2.5 }) {
    const [x1, y1] = project(from),
        [x2, y2] = project(to);
    return (
        <line
            {...{ x1, y1, x2, y2 }}
            stroke={color}
            strokeWidth={width}
            strokeDasharray={dashed ? '5 4' : undefined}
            strokeLinecap="round"
        />
    );
}

function Arrow({ project, from = origin, to, color, dashed = false }) {
    const [x1, y1] = project(from),
        [x2, y2] = project(to);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const back = 10;
    return (
        <g
            fill="none"
            stroke={color}
            strokeWidth={2.7}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line {...{ x1, y1, x2, y2 }} strokeDasharray={dashed ? '5 4' : undefined} />
            <path
                d={`M ${x2 - back * Math.cos(angle - 0.57)} ${y2 - back * Math.sin(angle - 0.57)} L ${x2} ${y2} L ${x2 - back * Math.cos(angle + 0.57)} ${y2 - back * Math.sin(angle + 0.57)}`}
            />
        </g>
    );
}
function Point({ project, at, color = teal, r = 4 }) {
    const [cx, cy] = project(at);
    return (
        <circle {...{ cx, cy, r }} fill={color} stroke="var(--bg, transparent)" strokeWidth="1" />
    );
}
function Label({ project, at, dx = 6, dy = -7, ...props }) {
    const [x, y] = project(at);
    return <Text x={x + dx} y={y + dy} {...props} />;
}
function Polygon({ project, points, color, dashed }) {
    return (
        <polygon
            points={points.map((p) => project(p).join(',')).join(' ')}
            fill={color}
            fillOpacity={dashed ? 0.045 : 0.12}
            stroke={color}
            strokeWidth="2.4"
            strokeDasharray={dashed ? '6 4' : undefined}
            strokeLinejoin="round"
        />
    );
}
function Legend({ items }) {
    const gap = 10,
        span = (W - 40) / items.length;
    return (
        <g>
            {items.map(([color, label], i) => (
                <g key={label} transform={`translate(${20 + i * span},242)`}>
                    <line x1="0" y1="-4" x2="13" y2="-4" stroke={color} strokeWidth="3" />
                    <Text x={13 + gap} y={0} color={muted} size={12}>
                        {label}
                    </Text>
                </g>
            ))}
        </g>
    );
}
function Product({ vi }) {
    const after = rectangle.map(([x, y]) => [x + y, 2 * y]);
    return (
        <Plot
            title={
                vi
                    ? 'Ma trận biến hình chữ nhật thành hình bình hành'
                    : 'Matrix multiplication transforms a rectangle into a parallelogram'
            }
            x={[-1, 4]}
            y={[-1, 3]}
            legend={
                <Legend
                    items={[
                        [blue, vi ? 'B: Hình ban đầu' : 'B: Original'],
                        [teal, vi ? 'AB: Sau biến đổi' : 'AB: Transformed']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Polygon {...{ project }} points={rectangle} color={blue} dashed />
                    <Polygon {...{ project }} points={after} color={teal} />
                    {[2, 3].map((i) => (
                        <Arrow
                            key={i}
                            {...{ project }}
                            from={rectangle[i]}
                            to={after[i]}
                            color={orange}
                        />
                    ))}
                    <Label {...{ project }} at={[3, 2]} color={teal}>
                        (3, 2)
                    </Label>
                    <Label {...{ project }} at={[2, 1]} dx={8} dy={12} color={blue}>
                        (2, 1)
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Reduction({ vi }) {
    const equations = ['x + 2y − z + w = 4', '2x + 5y + z + 3w = 9', 'x − y + 2z − w = 1'];
    return (
        <Frame
            title={
                vi
                    ? 'Hệ ba phương trình bốn ẩn và phép khử hàng thứ hai'
                    : 'Three equations in four unknowns and a row elimination'
            }
        >
            <Text x={24} y={18} color={muted} size={12}>
                {vi ? '3 phương trình · 4 ẩn' : '3 equations · 4 unknowns'}
            </Text>
            <path
                d="M46 31 Q36 31 36 43V65Q36 75 25 78Q36 81 36 91V113Q36 125 46 125"
                fill="none"
                stroke={muted}
                strokeWidth="1.6"
            />
            {equations.map((eq, i) => (
                <Text key={eq} x={58} y={54 + i * 29} size={17} color={i === 1 ? teal : ink}>
                    {eq}
                </Text>
            ))}
            <line x1="24" y1="144" x2="396" y2="144" stroke={grid} />
            <Text x={24} y={165} color={muted} size={12}>
                {vi ? 'Khử x ở hàng thứ hai' : 'Eliminate x from row two'}
            </Text>
            <g fontVariantNumeric="tabular-nums">
                <Text x={24} y={192} size={13} color={muted}>
                    R₂
                </Text>
                {rowSystem[1].map((v, i) => (
                    <Text key={i} x={90 + i * 44} y={192} anchor="middle" size={16}>
                        {v}
                    </Text>
                ))}
                <Text x={24} y={228} size={13} color={teal}>
                    R₂′
                </Text>
                <rect x="75" y="207" width="29" height="29" rx="4" fill={teal} opacity=".14" />
                {reducedSecond.map((v, i) => (
                    <Text
                        key={i}
                        x={90 + i * 44}
                        y={228}
                        color={i === 0 ? teal : ink}
                        anchor="middle"
                        size={16}
                    >
                        {v}
                    </Text>
                ))}
                <path d="M244 177V235" stroke={muted} strokeDasharray="3 3" />
                <Text x={90} y={249} anchor="middle" color={teal} size={12}>
                    {vi ? 'đã khử' : 'eliminated'}
                </Text>
            </g>
        </Frame>
    );
}
function Systems({ vi }) {
    return (
        <Plot
            title={
                vi ? 'Hai đường thẳng cắt nhau tại một điểm' : 'Two lines intersect at one point'
            }
            x={[-1, 5]}
            y={[-2, 4]}
            legend={
                <Legend
                    items={[
                        [blue, 'x + y = 3'],
                        [teal, 'x − y = 1']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Segment {...{ project }} from={[-1, 4]} to={[5, -2]} color={blue} />
                    <Segment {...{ project }} from={[-1, -2]} to={[5, 4]} color={teal} />
                    <Point {...{ project }} at={[2, 1]} color={orange} />
                    <Label {...{ project }} at={[2, 1]} color={orange}>
                        ?
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Regression({ vi }) {
    const fit = (x) => x + 7 / 5;
    return (
        <Plot
            title={
                vi
                    ? 'Năm điểm phân tán, đường hồi quy và khoảng sai lệch theo chiều dọc'
                    : 'Five scattered data points, their fitted line, and vertical residuals'
            }
            x={[-1, 5]}
            y={[-1, 8]}
            equal={false}
            legend={
                <Legend
                    items={[
                        [blue, vi ? 'Dữ liệu' : 'Data'],
                        [teal, vi ? 'Đường hồi quy' : 'Best-fit line'],
                        [orange, vi ? 'Sai lệch' : 'Residuals']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Segment
                        {...{ project }}
                        from={[-0.5, fit(-0.5)]}
                        to={[4.5, fit(4.5)]}
                        color={teal}
                    />
                    {regressionPoints.map(([x, y]) => (
                        <g key={x}>
                            <Segment
                                {...{ project }}
                                from={[x, y]}
                                to={[x, fit(x)]}
                                color={orange}
                                dashed
                                width={1.8}
                            />
                            <Point {...{ project }} at={[x, y]} color={blue} r={4.5} />
                        </g>
                    ))}
                </>
            )}
        </Plot>
    );
}
function Rotation({ vi }) {
    return (
        <Plot
            title={
                vi
                    ? 'Vector quay 90 độ quanh gốc tọa độ'
                    : 'A vector rotates 90 degrees about the origin'
            }
            x={[-2, 4]}
            y={[-1, 3]}
            legend={
                <Legend
                    items={[
                        [blue, vi ? 'Ban đầu' : 'Before'],
                        [teal, vi ? 'Sau phép quay' : 'After rotation']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Arrow {...{ project }} to={[2, 0]} color={blue} />
                    <Arrow {...{ project }} to={[0, 2]} color={teal} />
                    <path
                        d={`M${project([1.1, 0]).join(' ')} A${Math.abs(project([1.1, 0])[0] - project(origin)[0])} ${Math.abs(project([1.1, 0])[0] - project(origin)[0])} 0 0 0 ${project([0, 1.1]).join(' ')}`}
                        stroke={orange}
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="4 3"
                    />
                    <Label {...{ project }} at={[0.75, 0.75]} color={orange}>
                        90°
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Eigen({ vi }) {
    return (
        <Plot
            title={
                vi
                    ? 'Vector riêng nằm trên đường thẳng span(v) trước và sau khi nhân lambda bằng 2'
                    : 'The eigenvector remains on span(v) when scaled by eigenvalue 2'
            }
            x={[-2, 3]}
            y={[-2, 3]}
            legend={
                <Legend
                    items={[
                        [blue, 'v'],
                        [teal, 'Av = 2v'],
                        [orange, vi ? 'w đổi hướng' : 'w changes direction']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Segment
                        {...{ project }}
                        from={[-2, -2]}
                        to={[3, 3]}
                        color={muted}
                        dashed
                        width={1.2}
                    />
                    <Arrow {...{ project }} to={[2, 2]} color={teal} />
                    <Arrow {...{ project }} to={[1, 1]} color={blue} />
                    <Label {...{ project }} at={[1, 1]} color={blue} dx={8} dy={12}>
                        v
                    </Label>
                    <Label {...{ project }} at={[2, 2]} color={teal}>
                        2v
                    </Label>
                    <Label
                        {...{ project }}
                        at={[-1.55, -1.55]}
                        color={muted}
                        dx={-6}
                        dy={-8}
                        anchor="end"
                    >
                        span(v)
                    </Label>
                    <Arrow {...{ project }} to={[0, 1]} color={orange} dashed />
                    <Arrow {...{ project }} to={[1, 2]} color={orange} dashed />
                    <Label {...{ project }} at={[1, 2]} color={orange} dx={-6} dy={-9} anchor="end">
                        Aw
                    </Label>
                    <Label {...{ project }} at={[0, 1]} color={orange} dx={-6} dy={-7} anchor="end">
                        w
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Polynomial({ vi }) {
    const curves = [
        [blue, (x) => 1 + x],
        [orange, (x) => x + x * x],
        [teal, (x) => 1 + 2 * x + x * x]
    ];
    return (
        <Plot
            title={
                vi
                    ? 'Đồ thị p, q và p cộng q theo không gian đa thức'
                    : 'Graphs of p, q and p plus q in polynomial space'
            }
            x={[-2, 2]}
            y={[-1, 9]}
            equal={false}
            legend={
                <Legend
                    items={[
                        [blue, 'p = 1 + x'],
                        [orange, 'q = x + x²'],
                        [teal, 'p + q']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    {curves.map(([color, fn]) => {
                        const points = Array.from(
                            { length: 121 },
                            (_, i) => -2 + (i * 4) / 120
                        ).map((x) => project([x, fn(x)]));
                        return (
                            <polyline
                                key={color}
                                points={points.map((p) => p.join(',')).join(' ')}
                                stroke={color}
                                strokeWidth="2.6"
                                fill="none"
                                strokeLinejoin="round"
                            />
                        );
                    })}
                    {curves.map(([color, fn]) => (
                        <Point key={color} {...{ project }} at={[1, fn(1)]} color={color} />
                    ))}
                    <Segment
                        {...{ project }}
                        from={[1, 0]}
                        to={[1, 4]}
                        color={muted}
                        dashed
                        width={1}
                    />
                    <Label {...{ project }} at={[1, 4]} color={teal}>
                        2 + 2 = 4
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Dot({ vi }) {
    return (
        <Plot
            title={vi ? 'Hai vector tạo thành góc vuông' : 'Two vectors form a right angle'}
            x={[-3, 4]}
            y={[-1, 4]}
            legend={
                <Legend
                    items={[
                        [blue, 'u = (3, 1)'],
                        [teal, 'v = (−1, 3)']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Arrow {...{ project }} to={[3, 1]} color={blue} />
                    <Arrow {...{ project }} to={[-1, 3]} color={teal} />
                    <polyline
                        points={[
                            [0.42, 0.14],
                            [0.28, 0.56],
                            [-0.14, 0.42]
                        ]
                            .map((p) => project(p).join(','))
                            .join(' ')}
                        fill="none"
                        stroke={orange}
                        strokeWidth="1.7"
                    />
                    <Label {...{ project }} at={[0.28, 0.56]} color={orange}>
                        ?
                    </Label>
                </>
            )}
        </Plot>
    );
}
function Area({ vi }) {
    return (
        <Plot
            title={
                vi
                    ? 'Hình vuông đơn vị thành hình bình hành khi nhân ma trận'
                    : 'A unit square becomes a parallelogram under a matrix'
            }
            x={[-1, 5]}
            y={[-1, 3]}
            legend={
                <Legend
                    items={[
                        [blue, vi ? 'Diện tích 1' : 'Area 1'],
                        [teal, vi ? 'Diện tích mới?' : 'New area?']
                    ]}
                />
            }
        >
            {(project) => (
                <>
                    <Polygon
                        {...{ project }}
                        points={[
                            [0, 0],
                            [1, 0],
                            [1, 1],
                            [0, 1]
                        ]}
                        color={blue}
                        dashed
                    />
                    <Polygon
                        {...{ project }}
                        points={[
                            [0, 0],
                            [3, 0],
                            [4, 2],
                            [1, 2]
                        ]}
                        color={teal}
                    />
                    <Segment
                        {...{ project }}
                        from={[1, 0]}
                        to={[1, 2]}
                        color={orange}
                        dashed
                        width={1.5}
                    />
                    <Label {...{ project }} at={[2.5, 1]} color={teal} size={19} anchor="middle">
                        ?
                    </Label>
                </>
            )}
        </Plot>
    );
}
const illustrations = {
    product: Product,
    reduction: Reduction,
    systems: Systems,
    regression: Regression,
    rotation: Rotation,
    eigen: Eigen,
    polynomial: Polynomial,
    dot: Dot,
    area: Area
};

export default function OverviewDiagram({ id, vi }) {
    const Illustration = illustrations[id];
    return Illustration ? <Illustration vi={vi} /> : null;
}
