import React from 'react';
import { format, rationalValue } from './api.js';

import { groups, operations, labels, operationReason } from './catalog.js';

import { formatMathNotation, formatRowTrace } from './mathNotation.js';
import VectorSymbol, { VectorText } from './components/VectorSymbol.jsx';

import SvgVectorLabel, { vectorLabelNotation } from './components/SvgVectorLabel.jsx';

const local = (vi, en, vn) => (vi ? vn : en);
const asText = (v) => (typeof v === 'object' ? format(v) : String(v));
const num = (v) => {
    const x = typeof v === 'object' ? v : rationalValue(String(v));
    return Number(x.numerator) / Number(x.denominator);
};
export function Fraction({ value }) {
    const text = asText(value),
        parts = text.split('/');
    return parts.length === 2 ? (
        <span className="math-fraction">
            <span>{parts[0].replace('-', '−')}</span>
            <span>{parts[1]}</span>
        </span>
    ) : (
        <span>{text.replace('-', '−')}</span>
    );
}

export function MathLine({ value }) {
    const text = formatMathNotation(value);

    return (
        <span className="math-line">
            {text.split(/(-?\d+\/\d+|R\d+|\b[ABC]\[\d+,\d+\])/g).map((x, i) => {
                if (/^-?\d+\/\d+$/.test(x)) {
                    return <Fraction key={i} value={x} />;
                }

                if (/^R\d+$/.test(x)) {
                    return (
                        <span key={i}>
                            R<sub>{x.slice(1)}</sub>
                        </span>
                    );
                }

                if (/^[ABC]\[\d+,\d+\]$/.test(x)) {
                    return (
                        <span key={i}>
                            {x[0]}
                            <sub>{x.slice(2, -1)}</sub>
                        </span>
                    );
                }

                return (
                    <span key={i}>
                        <VectorText
                            value={x.replace(/\*/g, ' \u00D7 ').replace(/<->/g, ' \u2194 ')}
                        />
                    </span>
                );
            })}
        </span>
    );
}

export function MathMatrix({ rows, divider = -1, step = null }) {
    if (!rows?.length || !rows[0]?.length) return <span>∅</span>;
    return (
        <div className="math-scroll">
            <div
                className="math-matrix"
                style={{
                    gridTemplateColumns: `repeat(${rows[0].length},minmax(30px,max-content))`
                }}
            >
                {rows.flatMap((r, i) =>
                    r.map((v, j) => (
                        <span
                            key={`${i}-${j}`}
                            className={`${j === divider ? 'aug-divider ' : ''}${step && (i === step.targetRow || (step.operation === 'SWAP' && i === step.sourceRow)) ? 'math-changed ' : ''}${step && j === step.pivotColumn && i === (step.operation === 'REPLACE' ? step.sourceRow : step.targetRow) ? 'math-pivot' : ''}`}
                        >
                            <Fraction value={v} />
                        </span>
                    ))
                )}
            </div>
        </div>
    );
}
export function AnswerDisplay({ section, vi }) {
    const { kind, value } = section;
    if (kind === 'matrix') return <MathMatrix rows={value} />;
    if (kind === 'vector') return <MathMatrix rows={value.map((x) => [x])} />;
    if (kind === 'basis')
        return value.length ? (
            <div className="basis-math">
                {value.map((v, i) => (
                    <div key={i}>
                        <span className="math-line">
                            <VectorSymbol subscript={i + 1}>v</VectorSymbol>
                            {' = '}
                        </span>
                        <MathMatrix rows={v.map((x) => [x])} />
                    </div>
                ))}
            </div>
        ) : (
            <p>{local(vi, 'Empty basis: the zero space.', 'Cơ sở rỗng: không gian không.')}</p>
        );
    if (kind === 'rational')
        return (
            <div className="answer-value math-line">
                <Fraction value={value} />
            </div>
        );
    return (
        <div className="answer-value">
            {kind === 'boolean'
                ? value
                    ? local(vi, 'Yes', 'Có')
                    : local(vi, 'No', 'Không')
                : labels[vi ? 'vi' : 'en'][value] || String(value)}
        </div>
    );
}
// The legacy traces contain actual Java snapshots. Group rows into matrices; do not invent missing steps.
export function TracePaper({ trace, vi }) {
    const blocks = [];
    let lines = [],
        rows = [],
        divider = -1;
    const flushRows = () => {
        if (rows.length) {
            blocks.push({ rows, divider });
            rows = [];
            divider = -1;
        }
    };
    const flushLines = () => {
        if (lines.length) {
            blocks.push({ lines });
            lines = [];
        }
    };
    for (const raw of trace.split('\n')) {
        let line = raw.trim();
        if (!line) continue;

        line = formatRowTrace(line);

        if (/^Column \d+:/.test(line)) {
            line = line.replace(/^Column (\d+):/, (_, i) => `Column ${Number(i) + 1}:`);
        }

        const match = line.match(/^\[\s*([-\d/\s|]+)\]$/);

        if (match) {
            flushLines();
            const tokens = match[1].trim().split(/\s+/);
            if (tokens.includes('|')) divider = tokens.indexOf('|');
            const row = tokens.filter((t) => t !== '|');
            if (rows.length && rows[0].length !== row.length) flushRows();
            rows.push(row);
        } else {
            flushRows();
            if (/^=+.*=+$/.test(line)) {
                flushLines();
                blocks.push({ heading: line.replace(/=/g, '').trim() });
            } else if (
                /^(Calculate result|Swap R|R\d+\s*=|Pivot =|Final |No pivot|Column \d+)/.test(line)
            ) {
                flushLines();
                lines.push(line);
            } else lines.push(line);
        }
    }
    flushRows();
    flushLines();
    return (
        <div className="trace-paper">
            <p className="muted small">
                {local(
                    vi,
                    'Recorded by the Java algorithm. Row operations use 1-based labels; explicitly marked 0-based pivot lists retain the library convention.',
                    'Dữ liệu ghi từ thuật toán Java. Nhãn phép hàng bắt đầu từ 1; danh sách trụ ghi rõ 0-based giữ nguyên quy ước thư viện.'
                )}
            </p>
            {blocks.map((b, i) =>
                b.rows ? (
                    <MathMatrix key={i} rows={b.rows} divider={b.divider} />
                ) : b.heading ? (
                    <h3 key={i}>{b.heading}</h3>
                ) : (
                    <div className="trace-lines" key={i}>
                        {b.lines.map((line, j) => (
                            <div key={j}>
                                <MathLine value={line} />
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
}
const sectionLabel = (s, lang, op) =>
    s.label === 'contains' && ['ambient-basis', 'spans-ambient', 'basis-of-span'].includes(op.id)
        ? op[lang]
        : labels[lang][s.label] || s.label;
export function WorkedSolution({ op, state, lang }) {
    const vi = lang === 'vi',
        r = state.result;
    if (!r) return null;
    const a = state.matrix,
        b = state.second,
        answer = r.sections.find((s) => s.label === 'result');
    let equations = [];
    if (
        answer?.kind === 'matrix' &&
        [
            'add',
            'subtract',
            'scale',
            'multiply',
            'transpose',
            'matrix-space',
            'compose',
            'transform-batch'
        ].includes(op.id)
    ) {
        equations = answer.value.flatMap((row, i) =>
            row.map((v, j) => {
                const lhs = `C[${i + 1},${j + 1}]`;
                let expr = ['multiply', 'compose', 'transform-batch'].includes(op.id)
                    ? a[i].map((x, k) => `(${x}) × (${b[k][j]})`).join(' + ')
                    : op.id === 'scale'
                      ? `(${state.scalar}) × (${a[i][j]})`
                      : op.id === 'transpose'
                        ? `A[${j + 1},${i + 1}] = ${a[j][i]}`
                        : `(${a[i][j]}) ${op.id === 'subtract' ? '−' : '+'} (${b[i][j]})`;
                return `${lhs} = ${expr} = ${format(v)}`;
            })
        );
    } else if (
        answer?.kind === 'vector' &&
        ['vector-add', 'vector-subtract', 'vector-scale', 'transform'].includes(op.id)
    ) {
        equations = answer.value.map(
            (v, i) =>
                `w${i + 1} = ${op.id === 'transform' ? a[i].map((x, j) => `(${x}) × (${b[0][j]})`).join(' + ') : op.id === 'vector-scale' ? `(${state.scalar}) × (${a[0][i]})` : `(${a[0][i]}) ${op.id === 'vector-add' ? '+' : '−'} (${b[0][i]})`} = ${format(v)}`
        );
    } else if (op.id === 'cross') {
        equations = answer.value.map((v, i) => {
            const j = (i + 1) % 3,
                k = (i + 2) % 3;
            return `w${i + 1} = (${a[0][j]}) × (${b[0][k]}) − (${a[0][k]}) × (${b[0][j]}) = ${format(v)}`;
        });
    } else if (op.id === 'dot') {
        equations = [
            `@v(u) \u00B7 @v(v) = ${a[0]
                .map((x, i) => `(${x}) \u00D7 (${b[0][i]})`)
                .join(' + ')} = ${format(answer.value)}`
        ];
    }

    return (
        <section id="worked-solution" className="panel worked-paper">
            <span className="section-kicker">03 / {local(vi, 'WORKED SOLUTION', 'LỜI GIẢI')}</span>
            <h2>{local(vi, 'Step-by-step solution', 'Lời giải từng bước')}</h2>
            <article className="paper-step">
                <span className="step-number">1</span>
                <div>
                    <h3>{local(vi, 'Identify the given data', 'Xác định dữ liệu đề bài')}</h3>
                    <div className="given-math">
                        <div>
                            <span className="math-line">
                                {op.id.startsWith('polynomial') && op.vector ? (
                                    'p'
                                ) : op.vector ? (
                                    <VectorSymbol>u</VectorSymbol>
                                ) : (
                                    'A'
                                )}{' '}
                                =
                            </span>
                            <MathMatrix rows={a} />
                        </div>
                        {b && (
                            <div>
                                <span className="math-line">
                                    {op.id.startsWith('row-') ? (
                                        'i, j'
                                    ) : op.id === 'polynomial' ? (
                                        'q'
                                    ) : op.id === 'abstract-map' ? (
                                        '[p]'
                                    ) : op.secondVector ? (
                                        ['solve', 'least-squares', 'span'].includes(op.id) ? (
                                            <VectorSymbol>b</VectorSymbol>
                                        ) : (
                                            <VectorSymbol>v</VectorSymbol>
                                        )
                                    ) : (
                                        'B'
                                    )}{' '}
                                    =
                                </span>
                                <MathMatrix rows={b} />
                            </div>
                        )}
                        {state.scalar !== null && (
                            <div className="math-line">
                                {op.id === 'eigenspace' ? 'λ' : op.id === 'polynomial' ? 'x' : 'k'}{' '}
                                = <Fraction value={state.scalar} />
                            </div>
                        )}
                    </div>
                </div>
            </article>
            <article className="paper-step">
                <span className="step-number">2</span>
                <div>
                    <h3>{local(vi, 'Choose the mathematical rule', 'Chọn quy tắc toán học')}</h3>
                    <div className="formula">
                        <MathLine value={op.formula} />
                    </div>
                    <p>
                        <VectorText value={operationReason(op, lang)} />
                    </p>
                </div>
            </article>
            {(equations.length > 0 || r.trace) && (
                <article className="paper-step">
                    <span className="step-number">3</span>
                    <div>
                        <h3>{local(vi, 'Carry out the calculation', 'Thực hiện phép tính')}</h3>
                        {equations.length > 0 ? (
                            <div className="equation-stack">
                                {equations.map((e, i) => (
                                    <div key={i}>
                                        <MathLine value={e} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <TracePaper trace={r.trace} vi={vi} />
                        )}
                    </div>
                </article>
            )}
            <article className="paper-step">
                <span className="step-number">{equations.length || r.trace ? 4 : 3}</span>
                <div>
                    <h3>{local(vi, 'State the conclusion', 'Kết luận')}</h3>
                    <p>
                        {local(
                            vi,
                            'The exact Java result is shown below.',
                            'Kết quả chính xác từ Java được trình bày bên dưới.'
                        )}
                    </p>
                    {r.sections.map((s, i) => (
                        <div className="answer-section" key={i}>
                            <span className="field-label">{sectionLabel(s, lang, op)}</span>
                            <AnswerDisplay section={s} vi={vi} />
                        </div>
                    ))}
                </div>
            </article>
        </section>
    );
}
function Heatmap({ rows, title, vi }) {
    const values = rows.map((r) => r.map(num));
    if (!values.length || !values[0]?.length || !values.flat().every(Number.isFinite)) return null;
    const max = Math.max(1, ...values.flat().map(Math.abs)),
        w = 64,
        h = 40;
    return (
        <figure className="data-figure">
            <figcaption>{title}</figcaption>
            <svg
                viewBox={`0 0 ${w * values[0].length + 8} ${h * values.length + 8}`}
                role="img"
                aria-label={title}
            >
                {values.flatMap((r, i) =>
                    r.map((x, j) => (
                        <g key={`${i}-${j}`}>
                            <rect
                                x={4 + j * w}
                                y={4 + i * h}
                                width={w - 3}
                                height={h - 3}
                                rx="4"
                                fill={x < 0 ? '#d97706' : x > 0 ? '#2563eb' : '#94a3b8'}
                                fillOpacity={x === 0 ? 0.12 : 0.15 + (0.65 * Math.abs(x)) / max}
                            />
                            <text
                                x={4 + j * w + (w - 3) / 2}
                                y={4 + i * h + 23}
                                textAnchor="middle"
                                fontSize="11"
                                fill="currentColor"
                            >
                                {asText(rows[i][j]).length > 10 ? '…' : asText(rows[i][j])}
                            </text>
                            <title>{asText(rows[i][j])}</title>
                        </g>
                    ))
                )}
            </svg>
            <small>
                {local(
                    vi,
                    'Blue: positive · Amber: negative · Pale: zero. Intensity is relative to this matrix.',
                    'Xanh: dương · Cam: âm · Nhạt: 0. Độ đậm theo độ lớn trong ma trận.'
                )}
            </small>
        </figure>
    );
}
function Arrows({ items, vi, gridMatrix }) {
    items = items.filter((x) => [2, 3].includes(x.v.length));
    if (!items.length) return null;
    const dim = items[0].v.length;
    items = items.filter((x) => x.v.length === dim);
    const project = (v) => (dim === 2 ? v : [v[0] - 0.55 * v[2], v[1] - 0.35 * v[2]]);
    const data = items.map((x) => ({ ...x, p: project(x.v.map(num)) }));
    if (!data.every((x) => x.p.every(Number.isFinite))) return null;
    const mat =
        gridMatrix?.length === 2 && gridMatrix[0].length === 2 && gridMatrix[1].length === 2
            ? gridMatrix.map((r) => r.map(num))
            : null;
    const apply = (x, y) =>
        mat ? [mat[0][0] * x + mat[0][1] * y, mat[1][0] * x + mat[1][1] * y] : [x, y];
    const corners = mat ? [-1, 1].flatMap((x) => [-1, 1].map((y) => apply(x, y))).flat() : [];
    const extent = Math.max(1, ...data.flatMap((x) => x.p.map(Math.abs)), ...corners.map(Math.abs));
    const scale = 108 / extent,
        px = (x) => 160 + x * scale,
        py = (y) => 136 - y * scale;
    const colors = ['#2563eb', '#0d9488', '#d97706', '#a855f7', '#e11d48', '#0891b2'];
    return (
        <figure className="data-figure vector-view">
            <figcaption>
                {local(
                    vi,
                    dim === 3 ? '3D vectors (oblique projection)' : 'Vector geometry',
                    dim === 3 ? 'Vector 3D (hình chiếu xiên)' : 'Hình học vector'
                )}
            </figcaption>
            <svg viewBox="0 0 320 272" role="img" aria-label="Input-derived vector geometry">
                <defs>
                    {colors.map((c, i) => (
                        <marker
                            key={i}
                            id={`arrow-${i}`}
                            markerWidth="6"
                            markerHeight="6"
                            refX="5"
                            refY="3"
                            orient="auto"
                        >
                            <path d="M0 0L6 3L0 6Z" fill={c} />
                        </marker>
                    ))}
                </defs>
                {Array.from({ length: 9 }, (_, i) => (
                    <g key={i}>
                        <line
                            x1={52 + i * 27}
                            x2={52 + i * 27}
                            y1="28"
                            y2="244"
                            className="plot-grid"
                        />
                        <line
                            x1="52"
                            x2="268"
                            y1={28 + i * 27}
                            y2={28 + i * 27}
                            className="plot-grid"
                        />
                    </g>
                ))}
                <path d="M20 136H300M160 12V258" className="plot-axis" />
                <text x="302" y="132">
                    x
                </text>
                <text x="166" y="14">
                    y
                </text>
                <text x="145" y="150">
                    0
                </text>
                {dim === 3 && (
                    <g>
                        <line
                            x1="160"
                            y1="136"
                            x2={px(-0.55)}
                            y2={py(-0.35)}
                            className="plot-axis"
                        />
                        <text x={px(-0.55) - 12} y={py(-0.35) + 12}>
                            z
                        </text>
                    </g>
                )}
                {mat &&
                    [-1, -0.5, 0, 0.5, 1].flatMap((t, i) =>
                        [
                            [apply(t, -1), apply(t, 1)],
                            [apply(-1, t), apply(1, t)]
                        ].map(([a, b], j) => (
                            <line
                                key={`${i}-${j}`}
                                x1={px(a[0])}
                                y1={py(a[1])}
                                x2={px(b[0])}
                                y2={py(b[1])}
                                stroke="#0d9488"
                                strokeOpacity=".5"
                                strokeDasharray="3 3"
                            />
                        ))
                    )}
                {data.map((d, i) => (
                    <g key={i}>
                        <line
                            x1="160"
                            y1="136"
                            x2={px(d.p[0])}
                            y2={py(d.p[1])}
                            stroke={colors[i % 6]}
                            strokeWidth="2.5"
                            markerEnd={`url(#arrow-${i % 6})`}
                        />
                        <circle cx={px(d.p[0])} cy={py(d.p[1])} r="3" fill={colors[i % 6]} />

                        <SvgVectorLabel
                            x={px(d.p[0]) + 5}
                            y={py(d.p[1]) - 6 - (i % 3) * 10}
                            fontSize="11"
                            fill={colors[i % 6]}
                            value={d.name}
                        />
                    </g>
                ))}
            </svg>
            <div className="plot-legend">
                {data.map((d, i) => (
                    <div key={i}>
                        <i style={{ background: colors[i % 6] }} />
                        <VectorText value={vectorLabelNotation(d.name)} />
                        {' = '}({d.v.map(asText).join(', ')})
                    </div>
                ))}
            </div>
            <small>
                {local(
                    vi,
                    'Coordinates are exact; screen geometry is approximate.',
                    'Tọa độ chính xác; hình chiếu trên màn hình là gần đúng.'
                )}
                {mat &&
                    local(
                        vi,
                        ' Dashed grid is the image of a unit grid under A.',
                        ' Lưới nét đứt là ảnh của lưới đơn vị qua A.'
                    )}
            </small>
        </figure>
    );
}
function Components({ items, vi }) {
    return (
        <div>
            {items.map(({ v, name }, i) => (
                <Heatmap key={i} rows={[v]} title={name} vi={vi} />
            ))}
        </div>
    );
}
function PolynomialPlot({ a, b, result, vi }) {
    const list = [
        { name: 'p', v: a[0] },
        ...(b ? [{ name: 'q', v: b[0] }] : []),
        ...(result ? [{ name: 'result', v: result }] : [])
    ];
    const xs = Array.from({ length: 101 }, (_, i) => -2 + i * 0.04);
    const series = list.map((d) => ({
        ...d,
        y: xs.map((x) => d.v.map(num).reduceRight((acc, c) => acc * x + c, 0))
    }));
    const max = Math.max(1, ...series.flatMap((d) => d.y.map(Math.abs)));
    if (!Number.isFinite(max)) return null;
    return (
        <figure className="data-figure">
            <figcaption>
                {local(vi, 'Polynomial curves on [−2, 2]', 'Đồ thị đa thức trên [−2, 2]')}
            </figcaption>
            <svg viewBox="0 0 320 200" role="img" aria-label="Polynomial curves">
                <path d="M16 100H304M160 12V188" className="plot-axis" />
                {series.map((d, i) => (
                    <polyline
                        key={i}
                        points={d.y
                            .map((y, j) => `${16 + j * 2.88},${100 - (82 * y) / max}`)
                            .join(' ')}
                        fill="none"
                        stroke={['#2563eb', '#d97706', '#0d9488'][i]}
                        strokeWidth="2.5"
                    />
                ))}
                <text x="16" y="115">
                    −2
                </text>
                <text x="288" y="115">
                    2
                </text>
            </svg>
            <div className="plot-legend">
                {series.map((d, i) => (
                    <div key={i}>
                        <i style={{ background: ['#2563eb', '#d97706', '#0d9488'][i] }} />
                        {d.name}: ({d.v.map(asText).join(', ')})
                    </div>
                ))}
            </div>
            <small>
                {local(
                    vi,
                    'Sampled from entered coefficients; exact values are computed by Java.',
                    'Lấy mẫu từ hệ số nhập vào; Java tính giá trị chính xác.'
                )}
            </small>
        </figure>
    );
}
function SystemPlot({ a, b, vi }) {
    if (a[0].length !== 2 || b[0].length !== a.length) return null;
    const m = a.map((r) => r.map(num)),
        v = b[0].map(num);
    if (!m.flat().concat(v).every(Number.isFinite)) return null;
    const extent = Math.max(
        4,
        ...m
            .flatMap((r, i) => r.filter((x) => x !== 0).map((x) => Math.abs(v[i] / x)))
            .filter(Number.isFinite)
    );
    const scale = 110 / extent,
        px = (x) => 160 + x * scale,
        py = (y) => 130 - y * scale;
    const colors = ['#2563eb', '#0d9488', '#d97706', '#a855f7', '#e11d48'];
    return (
        <figure className="data-figure">
            <figcaption>
                {local(vi, 'Lines of the input system', 'Các đường thẳng của hệ đã nhập')}
            </figcaption>
            <svg viewBox="0 0 320 260" role="img" aria-label="System of equations">
                <defs>
                    <clipPath id="system-clip">
                        <rect x="18" y="12" width="284" height="236" />
                    </clipPath>
                </defs>
                <path d="M18 130H302M160 12V248" className="plot-axis" />
                <g clipPath="url(#system-clip)">
                    {m.map(([x, y], i) =>
                        y !== 0 ? (
                            <line
                                key={i}
                                x1={px(-extent)}
                                y1={py((v[i] + x * extent) / y)}
                                x2={px(extent)}
                                y2={py((v[i] - x * extent) / y)}
                                stroke={colors[i % 5]}
                                strokeWidth="2.4"
                            />
                        ) : x !== 0 ? (
                            <line
                                key={i}
                                x1={px(v[i] / x)}
                                x2={px(v[i] / x)}
                                y1="12"
                                y2="248"
                                stroke={colors[i % 5]}
                                strokeWidth="2.4"
                            />
                        ) : null
                    )}
                </g>
            </svg>
            <div className="plot-legend">
                {a.map((r, i) => (
                    <div key={i}>
                        <i style={{ background: colors[i % 5] }} />
                        {r[0]}x + ({r[1]})y = {b[0][i]}
                    </div>
                ))}
            </div>
            <small>
                {local(
                    vi,
                    'A common intersection is an exact solution; zero-coefficient equations have no line.',
                    'Giao điểm chung là nghiệm đúng; phương trình có mọi hệ số bằng 0 không có đường thẳng.'
                )}
            </small>
        </figure>
    );
}
export function VisualResult({ op, state, vi }) {
    const lang = vi ? 'vi' : 'en';

    const r = state.result;
    if (!r) return null;
    const { matrix: a, second: b } = state;
    const s = r.sections;
    const vectors = [];
    if (op.vector && !op.id.startsWith('polynomial'))
        vectors.push({ name: 'u', v: a[0] }, ...(b ? [{ name: 'v', v: b[0] }] : []));
    if (op.id === 'transform') vectors.push({ name: 'v', v: b[0] });
    if (op.id === 'transform-batch' && b)
        b[0].forEach((_, j) => vectors.push({ name: `v${j + 1}`, v: b.map((row) => row[j]) }));
    for (const x of s) {
        if (
            x.kind === 'vector' &&
            !['coordinates', 'coefficients', 'inputCoordinates'].includes(x.label)
        )
            vectors.push({
                name: labels[vi ? 'vi' : 'en'][x.label] || x.label,
                v: x.value
            });
    }
    const matrixResult = s.filter((x) => x.kind === 'matrix');
    if (op.id === 'transform-batch' && matrixResult.length)
        matrixResult[0].value[0].forEach((_, j) =>
            vectors.push({
                name: `T(v${j + 1})`,
                v: matrixResult[0].value.map((row) => row[j])
            })
        );
    const polynomial = op.id === 'polynomial' || op.id === 'polynomial-scale';
    const vectorGeometry =
        op.id.startsWith('vector-') ||
        [
            'dot',
            'cross',
            'transform',
            'transform-batch',
            'eigen',
            'eigenspace',
            'column-space',
            'row-space',
            'null-space',
            'left-null-space',
            'basis',
            'spaces'
        ].includes(op.id);
    return (
        <section className="visual-result">
            <div className="section-kicker">
                {local(vi, 'VISUAL INTERPRETATION', 'DIỄN GIẢI TRỰC QUAN')}
            </div>
            <p>
                <VectorText value={operationReason(op, lang)} />
            </p>
            {polynomial ? (
                <PolynomialPlot
                    a={a}
                    b={b}
                    result={s.find((x) => x.label === 'coordinates')?.value}
                    vi={vi}
                />
            ) : null}
            {op.id === 'solve' && <SystemPlot a={a} b={b} vi={vi} />}
            {vectorGeometry &&
                [2, 3].map((dim) => {
                    const vs = vectors.filter((x) => x.v.length === dim);
                    return vs.length ? (
                        <Arrows
                            key={dim}
                            items={vs}
                            vi={vi}
                            gridMatrix={
                                op.id === 'transform' || op.id === 'transform-batch' ? a : null
                            }
                        />
                    ) : null;
                })}
            {!polynomial && vectors.length > 0 && (
                <Components
                    items={vectors.filter((x) => !vectorGeometry || ![2, 3].includes(x.v.length))}
                    vi={vi}
                />
            )}
            {s
                .filter((x) => x.kind === 'basis' && x.value.length)
                .map((x, i) => {
                    const items = x.value.map((v, j) => ({ name: `b${j + 1}`, v }));
                    return (
                        <div key={i} className="basis-visual">
                            <h3>{labels[vi ? 'vi' : 'en'][x.label] || x.label}</h3>
                            {![
                                'abstract-map',
                                'polynomial',
                                'polynomial-basis',
                                'polynomial-scale'
                            ].includes(op.id) && [2, 3].includes(items[0].v.length) ? (
                                <Arrows items={items} vi={vi} />
                            ) : (
                                <Components items={items} vi={vi} />
                            )}
                        </div>
                    );
                })}
            <div className="heatmap-grid">
                <Heatmap
                    rows={a}
                    title={local(vi, 'Input A / components', 'Dữ liệu A / thành phần')}
                    vi={vi}
                />
                {b && !op.secondVector && <Heatmap rows={b} title="B" vi={vi} />}
                {matrixResult.map((x, i) => (
                    <Heatmap
                        key={i}
                        rows={x.value}
                        title={labels[vi ? 'vi' : 'en'][x.label] || x.label}
                        vi={vi}
                    />
                ))}
            </div>
            <a className="solution-link" href="#worked-solution">
                {local(vi, 'Read the worked solution ↓', 'Xem lời giải từng bước ↓')}
            </a>
        </section>
    );
}
export function ReductionVisual({ result, vi }) {
    return (
        <section className="visual-result">
            <Heatmap
                rows={result.steps[0].matrixAfter}
                title={local(vi, 'Original matrix', 'Ma trận gốc')}
                vi={vi}
            />
            <Heatmap
                rows={result.result}
                title={local(vi, 'Reduced matrix', 'Ma trận rút gọn')}
                vi={vi}
            />
            <p>
                {local(vi, 'Pivot columns: ', 'Cột trụ: ')}
                {result.pivotColumns.map((i) => i + 1).join(', ') || '∅'}.{' '}
                {local(
                    vi,
                    'Rank + nullity = number of columns.',
                    'Hạng + số chiều kernel = số cột.'
                )}
            </p>
            <a href="#worked-solution" className="solution-link">
                {local(vi, 'Read all row operations ↓', 'Xem tất cả bước khử hàng ↓')}
            </a>
        </section>
    );
}
export function Lessons({ lang, model }) {
    const vi = lang === 'vi';
    return (
        <div className="lesson-library">
            <div className="page-heading">
                <h1>
                    {local(
                        vi,
                        'Linear algebra learning library',
                        'Thư viện bài học đại số tuyến tính'
                    )}
                </h1>
                <p>
                    {local(
                        vi,
                        'Concepts, rules, and connected calculators. Exact computations use the Java library.',
                        'Khái niệm, quy tắc và công cụ tính liên kết. Tính toán chính xác bằng Java.'
                    )}
                </p>
            </div>
            <section className="panel">
                <h2>{local(vi, 'Gaussian elimination', 'Khử Gauss')}</h2>
                <p>
                    {local(
                        vi,
                        'Elementary row operations preserve row equivalence. REF exposes pivots; RREF also clears above them.',
                        'Các phép hàng sơ cấp bảo toàn tính tương đương hàng. REF tìm trụ; RREF còn khử phía trên trụ.'
                    )}
                </p>
                <MathLine value="kR₁ + R₂ → R₂ (k ∈ ℝ)" />
                <button className="secondary" onClick={() => model.navigate('reduction')}>
                    {local(vi, 'Open calculator', 'Mở công cụ')}
                </button>
            </section>
            {groups.map((g) => (
                <section key={g[0]} className="panel">
                    <h2>{g[vi ? 2 : 1]}</h2>
                    {operations
                        .filter((o) => o.group === g[0])
                        .map((o) => (
                            <article key={o.id} className="lesson-entry">
                                <h3>{o[lang]}</h3>
                                <div className="formula">
                                    <MathLine value={o.formula} />
                                </div>
                                <p>{vi ? o.whyVi : o.whyEn}</p>
                                <button
                                    className="secondary"
                                    onClick={() => model.navigate(g[0], o.id)}
                                >
                                    {local(vi, 'Practice in workspace', 'Luyện tập trong công cụ')}{' '}
                                    →
                                </button>
                            </article>
                        ))}
                </section>
            ))}
        </div>
    );
}
