import React, { useState } from 'react';
import { MathMatrix, MathLine, Fraction } from '../../Learning.jsx';
import { matrixAt } from '../animation.js';
import { valid as validRational } from '../../api.js';
import CoordinateScene, { palette } from './CoordinateScene.jsx';
import Playback from './Playback.jsx';
import VectorSymbol, { VectorText } from '../../components/VectorSymbol.jsx';

import {
    tr,
    section,
    vec,
    mat,
    zero,
    unit,
    add,
    sub,
    scale,
    dot,
    mul,
    mix,
    norm,
    column,
    safe,
    drawable,
    label,
    eigenpairs,
    isRegression
} from './math.js';
const blue = palette[0],
    teal = palette[1],
    orange = palette[2],
    purple = palette[3],
    red = palette[4];
const arrow = (to, name, color, extra = {}) => ({ to, name, color, ...extra });

const panel = (title, rows) => (
    <div className="v5-stage">
        <span className="section-kicker">{title}</span>
        <MathMatrix rows={rows} />
    </div>
);
const canonical = (a) =>
    a.every((r) => r.length === a.length) && drawable(a.length) && a.every(safe);
const basis = (s, key) => (section(s, key, 'basis') || []).map(vec);
const path = (a, v, t) => mul(matrixAt(a, t), v);
const squareVertices = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1]
];

export function MapLab({ op, state, vi, onVectorEdit }) {
    const id = op.id,
        a = mat(state.matrix),
        raw = section(state, 'result', 'matrix'),
        inv = id === 'inverse' ? mat(raw) : null;
    const second = ['multiply', 'compose'].includes(id) ? mat(state.second) : null;
    const b = second && canonical(second) && second.length === a.length ? second : null;
    const n = a.length,
        m = a[0].length;
    const initial = id === 'transform' ? vec(state.second[0]) : unit(m, 0);
    const [input, setInput] = useState(initial.map(String));
    const [extra, setExtra] = useState(true);
    const eigen = ['eigen', 'eigenspace'].includes(id) ? eigenpairs(state) : [];
    const mapTitle = tr(vi, 'A as a linear transformation', 'A dưới góc nhìn ánh xạ tuyến tính');
    if (!drawable(n) || !drawable(m) || !a.every(safe))
        return (
            <p className="notice">
                {tr(
                    vi,
                    'The exact calculation remains available; this geometry is outside the display range.',
                    'Kết quả chính xác vẫn có; hình học vượt giới hạn hiển thị.'
                )}
            </p>
        );
    if (n !== m || !canonical(a) || (second && !b)) {
        const v = initial.length === m ? initial : unit(m, 0),
            w = mul(a, v);
        return (
            <>
                <h3>{mapTitle}</h3>
                <p>
                    A : ℝ<sup>{m}</sup> → ℝ<sup>{n}</sup>
                </p>
                <Playback vi={vi}>
                    {({ t, labels }) => (
                        <div className="v5-two">
                            <CoordinateScene
                                vi={vi}
                                dim={m}
                                labels={labels}
                                title={tr(vi, 'Domain', 'Không gian nguồn')}
                                vectors={[arrow(v, 'v', blue)]}
                            />
                            <CoordinateScene
                                vi={vi}
                                dim={n}
                                labels={labels}
                                title={tr(vi, 'Codomain', 'Không gian đích')}
                                extentPoints={[w]}
                                vectors={[arrow(scale(w, t), 'Av', teal)]}
                            />
                        </div>
                    )}
                </Playback>
                <p className="muted small">
                    {tr(
                        vi,
                        'Separate coordinate spaces; the arrow is revealed in the codomain, not continuously mapped between different dimensions.',
                        'Hai không gian tọa độ riêng; vector ảnh được hiện dần trong không gian đích, không phải biến đổi liên tục giữa hai số chiều.'
                    )}
                </p>
            </>
        );
    }
    if (inv && !canonical(inv)) return null;
    const v = input.map(numberInput),
        valid = safe(v) && input.every(validRational);
    const probes = [
        ...Array.from({ length: n }, (_, j) => ({ v: unit(n, j), name: `e${j + 1}`, color: blue })),
        ...(valid ? [{ v, name: 'v', color: orange }] : []),
        ...(id === 'transform-batch'
            ? state.second[0].map((_, j) => ({
                  v: column(mat(state.second), j),
                  name: `v${j + 1}`,
                  color: orange
              }))
            : []),
        ...eigen
            .filter((e) => safe(e.v) && norm(e.v) > 0)
            .map((e, i) => ({
                v: scale(e.v, 1 / norm(e.v)),
                name: `E${i + 1} (λ=${Number(e.lambda.toPrecision(4))})`,
                color: teal
            })),
        ...(eigen.length && extra
            ? Array.from({ length: 8 }, (_, i) => ({
                  v: [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)],
                  name: '',
                  color: purple,
                  opacity: 0.32
              })).filter((p) => n === 2)
            : [])
    ];
    const end = (p) => (inv ? p : b ? mul(a, mul(b, p)) : mul(a, p));
    const at = (p, t) =>
        inv
            ? t <= 0.5
                ? path(a, p, t * 2)
                : path(inv, mul(a, p), t * 2 - 1)
            : b
              ? t <= 0.5
                  ? path(b, p, t * 2)
                  : path(a, mul(b, p), t * 2 - 1)
              : path(a, p, t);
    const endpoints = (p) => [p, inv ? mul(a, p) : b ? mul(b, p) : mul(a, p), end(p)];
    const grid =
        n === 2
            ? Array.from({ length: 5 }, (_, i) => i - 2).flatMap((k) => [
                  [
                      [k, -2],
                      [k, 2]
                  ],
                  [
                      [-2, k],
                      [2, k]
                  ]
              ])
            : Array.from({ length: 8 }, (_, mask) =>
                  Array.from({ length: 3 }, (_, j) => j)
                      .filter((j) => !(mask & (1 << j)))
                      .map((j) => {
                          const v = Array.from({ length: 3 }, (_, i) => +!!(mask & (1 << i)));
                          return [v, add(v, unit(3, j))];
                      })
              ).flat();
    return (
        <>
            <div className="v5-math-title">
                <h3>{mapTitle}</h3>
                <span>
                    <VectorText
                        value={
                            inv
                                ? '@v(v) \u2192 A@v(v) \u2192 A\u207B\u00B9A@v(v) = @v(v)'
                                : b
                                  ? '@v(v) \u2192 B@v(v) \u2192 A(B@v(v))'
                                  : '@v(v) \u2192 A@v(v)'
                        }
                    />
                </span>
            </div>
            {eigen.length > 0 && (
                <p>
                    {tr(
                        vi,
                        'Eigenvectors remain on their eigenlines. Negative eigenvalues reverse orientation; zero collapses a vector to the origin.',
                        'Vector riêng nằm trên đường thẳng riêng. Trị riêng âm đảo chiều; trị riêng bằng 0 đưa vector về gốc.'
                    )}
                </p>
            )}
            {id === 'eigenspace' && !eigen.length && (
                <p>
                    {tr(
                        vi,
                        'No nonzero eigenvector for the requested λ.',
                        'Không có vector riêng khác không với λ đã nhập.'
                    )}
                </p>
            )}
            <div className="v5-buttons">
                <span>{tr(vi, 'Probe vector', 'Vector thử')}</span>
                {input.map((x, i) => (
                    <input
                        className="v5-coordinate-input"
                        aria-label={`v${i + 1}`}
                        key={i}
                        value={x}
                        onChange={(e) =>
                            setInput((old) => old.map((p, j) => (j === i ? e.target.value : p)))
                        }
                    />
                ))}
                {id === 'transform' && onVectorEdit && (
                    <button
                        className="secondary"
                        disabled={!valid || input.some((x) => x.length > 24)}
                        onClick={() => onVectorEdit(input)}
                    >
                        {tr(vi, 'Use as exact input', 'Dùng làm đầu vào chính xác')}
                    </button>
                )}
                {eigen.length > 0 && (
                    <label>
                        <input
                            type="checkbox"
                            checked={extra}
                            onChange={(e) => setExtra(e.target.checked)}
                        />
                        {tr(vi, 'Other directions', 'Các hướng khác')}
                    </label>
                )}
            </div>
            {!valid && (
                <p className="error">
                    {tr(vi, 'Enter finite numbers or fractions.', 'Nhập số hữu hạn hoặc phân số.')}
                </p>
            )}
            <Playback vi={vi}>
                {({ t, compare, labels }) => {
                    const vectors = probes.flatMap((p) => [
                        ...(compare && p.name
                            ? [arrow(p.v, `${p.name}₀`, p.color, { dashed: true, opacity: 0.42 })]
                            : []),
                        arrow(at(p.v, t), p.name, p.color, { opacity: p.opacity })
                    ]);
                    const lines = grid.flatMap(([v, w]) => [
                        ...(compare
                            ? [{ a: v, b: w, color: blue, dashed: true, opacity: 0.2 }]
                            : []),
                        { a: at(v, t), b: at(w, t), color: orange, opacity: 0.4 }
                    ]);
                    const eigLines = eigen
                        .filter((e) => safe(e.v) && norm(e.v) > 0)
                        .map((e) => ({
                            a: scale(e.v, -2 / norm(e.v)),
                            b: scale(e.v, 2 / norm(e.v)),
                            color: teal,
                            dashed: true
                        }));
                    return (
                        <>
                            <CoordinateScene
                                vi={vi}
                                dim={n}
                                labels={labels}
                                title={
                                    inv
                                        ? t <= 0.5
                                            ? 'A'
                                            : 'A⁻¹'
                                        : b
                                          ? t <= 0.5
                                              ? 'B'
                                              : 'A'
                                          : mapTitle
                                }
                                vectors={vectors}
                                segments={[...lines, ...eigLines]}
                                planes={
                                    n === 2
                                        ? [
                                              {
                                                  points: squareVertices.map((p) => at(p, t)),
                                                  color: orange
                                              }
                                          ]
                                        : []
                                }
                                extentPoints={[
                                    ...probes.flatMap((p) => endpoints(p.v)),
                                    ...grid.flatMap((g) => g.flatMap(endpoints))
                                ]}
                            />
                            {id === 'determinant' && (
                                <p>
                                    <MathLine value="det(A) = " />
                                    <Fraction value={section(state, 'determinant')} /> ·{' '}
                                    {tr(
                                        vi,
                                        'Absolute determinant is the area/volume scaling; sign encodes orientation.',
                                        'Trị tuyệt đối định thức là hệ số diện tích/thể tích; dấu thể hiện hướng.'
                                    )}
                                </p>
                            )}
                            {valid && (
                                <p className="muted">
                                    <VectorSymbol>v</VectorSymbol>
                                    {' \u2248 '}({label(v)}){' \u2192 '}({label(at(v, t))})
                                </p>
                            )}
                        </>
                    );
                }}
            </Playback>
            <p className="muted small">
                {tr(
                    vi,
                    'The intermediate motion is a chosen illustration, not a unique transformation path. Exact endpoints remain in the Java result above.',
                    'Chuyển động trung gian là cách minh họa được chọn, không phải quỹ đạo duy nhất. Kết quả chính xác vẫn nằm ở phần Java phía trên.'
                )}
            </p>
            {b && (
                <div className="v5-three">
                    {panel('B', state.second)}
                    {panel('A', state.matrix)}
                    {panel('AB', raw)}
                </div>
            )}
        </>
    );
}
function numberInput(x) {
    const [a, b = '1'] = String(x).split('/');
    return Number(a) / Number(b);
}

function padPolynomialVector(v, n) {
    return [...v, ...Array(Math.max(0, n - v.length)).fill(0)];
}

function polynomialExpression(row, name = 'p') {
    if (!row?.length) {
        return `${name}(x) = 0`;
    }

    const terms = row.map((coefficient, degree) => {
        const c = String(coefficient);

        if (degree === 0) {
            return `(${c})`;
        }

        if (degree === 1) {
            return `(${c})x`;
        }

        return `(${c})x^${degree}`;
    });

    return `${name}(x) = ${terms.join(' + ')}`;
}

function firstVectorSection(state, keys) {
    for (const key of keys) {
        const raw = section(state, key, 'vector') || section(state, key);

        if (Array.isArray(raw)) {
            return vec(raw);
        }
    }

    return null;
}

export function AbstractPolynomialLab({ op, state, vi }) {
    const id = op.id;

    const rawP = state.matrix?.[0] || [];
    const rawQ = state.second?.[0] || null;

    const p = rawP.length ? vec(rawP) : [];
    const q = rawQ?.length ? vec(rawQ) : null;

    const javaResult = firstVectorSection(state, ['coordinates', 'result', 'scaled', 'sum']);

    /*
     * POLYNOMIAL LINEAR MAP
     *
     * A coefficient vector represents a polynomial.
     *
     * Example:
     * 1 + 2x + 3x²  <->  (1, 2, 3)
     */
    if (id === 'abstract-map') {
        if (!q) {
            return null;
        }

        const input = q;

        const output = javaResult || (state.matrix?.length ? mul(mat(state.matrix), input) : null);

        if (!output) {
            return null;
        }

        const domainDim = input.length;
        const codomainDim = output.length;

        const kernel = basis(state, 'kernel');
        const image = basis(state, 'image');

        return (
            <>
                <h3>
                    {tr(
                        vi,
                        'Polynomial linear map in coordinate space',
                        'Ánh xạ đa thức trong không gian tọa độ'
                    )}
                </h3>

                <div className="v5-equation">[p] → A[p] = [T(p)]</div>

                <p>
                    {tr(
                        vi,
                        'A polynomial is represented by its coefficient vector. The matrix acts on those coordinates exactly like an ordinary linear transformation.',
                        'Một đa thức được biểu diễn bằng vector hệ số. Ma trận tác động lên các tọa độ đó giống như một ánh xạ tuyến tính thông thường.'
                    )}
                </p>

                <Playback vi={vi}>
                    {({ t, labels }) => (
                        <div className="v5-two">
                            {drawable(domainDim) ? (
                                <CoordinateScene
                                    vi={vi}
                                    dim={domainDim}
                                    labels={labels}
                                    title={tr(vi, 'Polynomial domain', 'Không gian đa thức nguồn')}
                                    vectors={[
                                        arrow(input, '[p]', blue),

                                        ...kernel.map((v, i) =>
                                            arrow(v, `ker ${i + 1}`, orange, {
                                                opacity: 0.5
                                            })
                                        )
                                    ]}
                                    extentPoints={[input, ...kernel]}
                                />
                            ) : (
                                <div className="v5-stage">
                                    <span className="section-kicker">
                                        {tr(vi, 'Domain coordinates', 'Tọa độ miền nguồn')}
                                    </span>

                                    <MathMatrix rows={[rawQ]} />
                                </div>
                            )}

                            {drawable(codomainDim) ? (
                                <CoordinateScene
                                    vi={vi}
                                    dim={codomainDim}
                                    labels={labels}
                                    title={tr(vi, 'Polynomial codomain', 'Không gian đa thức đích')}
                                    vectors={[
                                        arrow(scale(output, t), '[T(p)]', teal),

                                        ...image.map((v, i) =>
                                            arrow(v, `Im ${i + 1}`, purple, {
                                                opacity: 0.5
                                            })
                                        )
                                    ]}
                                    extentPoints={[output, ...image]}
                                />
                            ) : (
                                <div className="v5-stage">
                                    <span className="section-kicker">
                                        {tr(vi, 'Output coordinates', 'Tọa độ đầu ra')}
                                    </span>

                                    <MathMatrix rows={[output]} />
                                </div>
                            )}
                        </div>
                    )}
                </Playback>

                <div className="v5-equation">{polynomialExpression(rawQ, 'p')}</div>
            </>
        );
    }

    /*
     * POLYNOMIAL SPACE
     *
     * Addition in P_n is just vector addition
     * of coefficient coordinates.
     */
    if (id === 'polynomial') {
        if (!q) {
            return null;
        }

        const n = Math.max(p.length, q.length, javaResult?.length || 0);

        const P = padPolynomialVector(p, n);
        const Q = padPolynomialVector(q, n);

        const result = javaResult ? padPolynomialVector(javaResult, n) : add(P, Q);

        return (
            <>
                <h3>
                    {tr(
                        vi,
                        'Polynomial space as coefficient space',
                        'Không gian đa thức dưới dạng tọa độ hệ số'
                    )}
                </h3>

                <div className="v5-equation">
                    P<sub>{n - 1}</sub> ≅ ℝ<sup>{n}</sup>
                </div>

                <p>
                    {tr(
                        vi,
                        'The coefficients of a polynomial behave like vector coordinates.',
                        'Các hệ số của đa thức hoạt động như tọa độ của một vector.'
                    )}
                </p>

                {drawable(n) ? (
                    <Playback vi={vi}>
                        {({ t, labels, compare }) => {
                            const current = add(P, scale(Q, t));

                            return (
                                <CoordinateScene
                                    vi={vi}
                                    dim={n}
                                    labels={labels}
                                    title={tr(vi, 'Coefficient space', 'Không gian hệ số')}
                                    vectors={[
                                        arrow(P, 'p', blue),

                                        arrow(Q, 'q', purple, {
                                            opacity: 0.55
                                        }),

                                        {
                                            from: P,
                                            to: current,
                                            name: 'q',
                                            color: orange
                                        },

                                        arrow(current, 'p + q', teal),

                                        ...(compare
                                            ? [
                                                  arrow(result, 'final', teal, {
                                                      dashed: true,
                                                      opacity: 0.4
                                                  })
                                              ]
                                            : [])
                                    ]}
                                    extentPoints={[P, Q, result]}
                                />
                            );
                        }}
                    </Playback>
                ) : (
                    <div className="v5-stage">
                        <MathMatrix rows={[result]} />
                    </div>
                )}

                <div className="v5-equation">
                    {polynomialExpression(rawP, 'p')}
                    <br />
                    {polynomialExpression(rawQ, 'q')}
                </div>
            </>
        );
    }

    /*
     * POLYNOMIAL BASIS
     */
    if (id === 'polynomial-basis') {
        const n = state.matrix.length;

        const rawBasis = section(state, 'basis', 'basis');

        if (!Array.isArray(rawBasis)) {
            return (
                <p className="notice">
                    {tr(vi, 'Basis result is unavailable.', 'Chưa có kết quả cơ sở.')}
                </p>
            );
        }

        const basisVectors = rawBasis.map(vec);

        const generators = state.matrix[0].map((_, j) => column(mat(state.matrix), j));

        const canDraw = drawable(n) && basisVectors.every(safe) && generators.every(safe);

        return (
            <>
                <h3>
                    {tr(
                        vi,
                        'Polynomial basis in coefficient space',
                        'Cơ sở đa thức trong không gian hệ số'
                    )}
                </h3>

                <div className="v5-equation">
                    P<sub>{n - 1}</sub>
                    {' ↔ '}ℝ<sup>{n}</sup>
                </div>

                <p>
                    {tr(
                        vi,
                        'Each column represents a polynomial. The basis contains independent generators that span the same subspace.',
                        'Mỗi cột biểu diễn một đa thức. Cơ sở gồm các vector sinh độc lập tạo ra cùng một không gian con.'
                    )}
                </p>

                {canDraw && (
                    <CoordinateScene
                        vi={vi}
                        dim={n}
                        title={tr(
                            vi,
                            'Polynomial generators and basis',
                            'Các đa thức sinh và cơ sở'
                        )}
                        vectors={[
                            ...generators.map((v, i) =>
                                arrow(v, `p${i + 1}`, blue, {
                                    opacity: 0.35,
                                    dashed: true
                                })
                            ),

                            ...basisVectors.map((v, i) => arrow(v, `b${i + 1}`, teal))
                        ]}
                        extentPoints={[...generators, ...basisVectors]}
                    />
                )}

                <div className="v5-stage">
                    <h3>{tr(vi, 'Basis coordinates', 'Tọa độ cơ sở')}</h3>

                    {rawBasis.length ? (
                        <MathMatrix rows={rawBasis} />
                    ) : (
                        <p>{tr(vi, 'Empty basis: zero space.', 'Cơ sở rỗng: không gian không.')}</p>
                    )}
                </div>

                <div className="v5-equation">dim(span) = {basisVectors.length}</div>

                <p style={{ color: blue }}>
                    {tr(vi, 'Blue: original generators', 'Xanh dương: các vector sinh ban đầu')}
                </p>

                <p style={{ color: teal }}>
                    {tr(
                        vi,
                        'Teal: independent basis vectors',
                        'Xanh ngọc: các vector cơ sở độc lập'
                    )}
                </p>
            </>
        );
    }

    /*
     * POLYNOMIAL SCALING
     */
    if (id === 'polynomial-scale') {
        const k = numberInput(state.scalar ?? 1);

        const result = javaResult || scale(p, k);

        const n = Math.max(p.length, result.length);

        const P = padPolynomialVector(p, n);

        const R = padPolynomialVector(result, n);

        return (
            <>
                <h3>{tr(vi, 'Scaling a polynomial', 'Nhân vô hướng một đa thức')}</h3>

                <div className="v5-equation">p → kp</div>

                <p>
                    {tr(
                        vi,
                        'Scaling a polynomial multiplies every coefficient by the same scalar.',
                        'Nhân vô hướng một đa thức nghĩa là nhân mọi hệ số với cùng một số.'
                    )}
                </p>

                {drawable(n) ? (
                    <Playback vi={vi}>
                        {({ t, labels, compare }) => (
                            <CoordinateScene
                                vi={vi}
                                dim={n}
                                labels={labels}
                                title={tr(
                                    vi,
                                    'Scaling in coefficient space',
                                    'Co giãn trong không gian hệ số'
                                )}
                                vectors={[
                                    ...(compare
                                        ? [
                                              arrow(P, 'p', blue, {
                                                  dashed: true,
                                                  opacity: 0.45
                                              })
                                          ]
                                        : []),

                                    arrow(mix(P, R, t), 'kp', teal)
                                ]}
                                extentPoints={[P, R]}
                            />
                        )}
                    </Playback>
                ) : (
                    <div className="v5-stage">
                        <MathMatrix rows={[R]} />
                    </div>
                )}

                <div className="v5-equation">{polynomialExpression(rawP, 'p')}</div>
            </>
        );
    }

    return null;
}

function spaceShape(vs, n, color) {
    if (vs.length === 1 && norm(vs[0]) > 0) {
        const u = scale(vs[0], 1 / norm(vs[0]));
        return { segments: [{ a: scale(u, -2), b: scale(u, 2), color, dashed: true }], planes: [] };
    }
    if (vs.length === 2 && vs.every((v) => norm(v) > 0)) {
        const [u, v] = vs.map((x) => scale(x, 1.5 / norm(x)));
        return {
            segments: [],
            planes: [{ points: [add(u, v), sub(v, u), scale(add(u, v), -1), sub(u, v)], color }]
        };
    }
    return { segments: [], planes: [] };
}
function SpacePanel({ vi, n, groups, vectors = [], labels = true, title, extentPoints = [] }) {
    const valid = drawable(n) && groups.every((g) => g.vs.every((v) => v.length === n && safe(v)));
    if (!valid)
        return (
            <div className="v5-stage">
                <h3>
                    {title} · ℝ<sup>{n}</sup>
                </h3>
                {groups.map((g) => (
                    <div key={g.name}>
                        <p>
                            {g.name} · dim = {g.vs.length}
                        </p>
                        {g.raw?.length ? <MathMatrix rows={g.raw} /> : <span>{'{0}'}</span>}
                    </div>
                ))}
            </div>
        );
    const shapes = groups.map((g) => spaceShape(g.vs, n, g.color));
    return (
        <>
            <CoordinateScene
                vi={vi}
                dim={n}
                title={title}
                labels={labels}
                vectors={[
                    ...groups.flatMap((g) =>
                        g.vs.map((v, i) => arrow(v, `${g.name} ${i + 1}`, g.color))
                    ),
                    ...vectors
                ]}
                segments={shapes.flatMap((s) => s.segments)}
                planes={shapes.flatMap((s) => s.planes)}
                extentPoints={extentPoints}
            />
            <p className="v5-space-caption">
                {groups.map((g) => (
                    <span key={g.name} style={{ color: g.color }}>
                        {g.name}: dim {g.vs.length}
                        {g.vs.length === 0 ? ' · {0}' : ''}
                        {g.vs.length === n ? ` · ℝ${n}` : ''}
                    </span>
                ))}
            </p>
        </>
    );
}
function group(state, key, name, color) {
    return { name, color, vs: basis(state, key), raw: section(state, key, 'basis') || [] };
}
export function SubspaceLab({ op, state, vi }) {
    const a = mat(state.matrix),
        m = a.length,
        n = a[0].length,
        id = op.id;
    const row = group(state, 'rowSpace', 'Row(A)', blue),
        kernel = group(state, 'kernel', 'N(A)', teal),
        col = group(state, 'columnSpace', 'Col(A)', orange),
        left = group(state, 'leftNullSpace', 'N(Aᵀ)', red);
    const [k, setK] = useState(1);
    if (id === 'spaces') {
        const xr = row.vs[0] || zero(n),
            xn = kernel.vs[0] || zero(n),
            x = add(xr, scale(xn, k)),
            b = mul(a, xr);
        return (
            <>
                <h3>{tr(vi, 'The four fundamental subspaces', 'Bốn không gian con cơ bản')}</h3>
                <div className="v5-equation">Row(A) ⊥ N(A) &nbsp; | &nbsp; Col(A) ⊥ N(Aᵀ)</div>
                <div className="v5-map-flow">
                    <span>
                        ℝ<sup>{n}</sup>
                    </span>
                    <span>A →</span>
                    <span>
                        ℝ<sup>{m}</sup>
                    </span>
                </div>
                <label className="v5-slider">
                    {tr(vi, 'Null-space coefficient', 'Hệ số vector kernel')}: {k}
                    <input
                        type="range"
                        min="-3"
                        max="3"
                        step=".25"
                        value={k}
                        onChange={(e) => setK(Number(e.target.value))}
                    />
                </label>
                <div className="v5-two">
                    <div>
                        <SpacePanel
                            vi={vi}
                            n={n}
                            title={tr(
                                vi,
                                'Domain: row space + null space',
                                'Không gian nguồn: hàng + nghiệm'
                            )}
                            groups={[row, kernel]}
                            vectors={[
                                arrow(xr, 'x_row', blue),
                                arrow(scale(xn, k), 'x_null', teal),
                                arrow(x, 'x', purple)
                            ]}
                            extentPoints={[add(xr, scale(xn, -3)), add(xr, scale(xn, 3))]}
                        />
                    </div>
                    <div>
                        <SpacePanel
                            vi={vi}
                            n={m}
                            title={tr(
                                vi,
                                'Codomain: column + left null space',
                                'Không gian đích: cột + nghiệm trái'
                            )}
                            groups={[col, left]}
                            vectors={[arrow(b, 'Ax', purple)]}
                        />
                    </div>
                </div>
                <div className="v5-equation">
                    <VectorText
                        value={
                            '@v(x) = @v(x,row) + @v(x,null)' +
                            ' \u21D2 ' +
                            'A@v(x) = A@v(x,row), ' +
                            'A@v(x,null) = @v(0)'
                        }
                    />
                </div>
                <p>
                    {tr(
                        vi,
                        'Move the null-space coefficient: the input changes, but its image stays fixed. Row and null space are orthogonal complements in the domain; column and left null space are orthogonal complements in the codomain.',
                        'Thay đổi hệ số kernel: đầu vào thay đổi, nhưng ảnh không đổi. Không gian hàng và nghiệm là hai phần bù trực giao ở nguồn; không gian cột và nghiệm trái là hai phần bù trực giao ở đích.'
                    )}
                </p>
                <p className="muted small">
                    {tr(
                        vi,
                        'The probe is built from the first returned basis vector of each space (or zero for the zero space).',
                        'Vector thử được tạo từ vector cơ sở đầu tiên của từng không gian (hoặc vector không nếu không gian bằng 0).'
                    )}
                </p>
            </>
        );
    }
    const map = {
        'column-space': [col, m],
        'row-space': [row, n],
        'null-space': [kernel, n],
        'left-null-space': [left, m],
        basis: [group(state, 'basis', 'Basis', blue), m],
        independence: [group(state, 'basis', 'Basis', blue), m],
        span: [group(state, 'basis', 'Span', blue), m]
    };
    const entry = map[id];
    if (!entry) return null;
    const [g, d] = entry;
    return (
        <>
            <h3>{tr(vi, 'Subspace and its basis', 'Không gian con và cơ sở')}</h3>
            <SpacePanel
                vi={vi}
                n={d}
                title={`${g.name} ⊆ ℝ${d}`}
                groups={[g]}
                vectors={
                    id === 'span' && state.second ? [arrow(vec(state.second[0]), 'b', purple)] : []
                }
            />
        </>
    );
}

export function ProjectionLab({ state, vi, onVectorEdit }) {
    const a = mat(state.matrix),
        b = vec(state.second[0]),
        fit = vec(section(state, 'fitted', 'vector')),
        r = vec(section(state, 'residual', 'vector')),
        x = vec(section(state, 'particular', 'vector'));
    const m = b.length,
        reg = isRegression(a) && x.length === 2;
    const [observations, setObservations] = useState(state.second[0]);
    if (![b, fit, r, x, ...a].every(safe))
        return (
            <p className="notice">
                {tr(
                    vi,
                    'Values exceed the display range. See exact Java results.',
                    'Giá trị vượt giới hạn hiển thị. Xem kết quả Java chính xác.'
                )}
            </p>
        );
    return (
        <>
            <h3>
                {tr(
                    vi,
                    'Least squares: projection and residuals',
                    'Bình phương tối thiểu: phép chiếu và phần dư'
                )}
            </h3>

            <div className="v5-equation">
                <VectorText value={'@v(b) = A@vh(x) + @v(r)' + '  |  ' + 'A\u1D40@v(r) = @v(0)'} />
            </div>

            {reg && onVectorEdit && (
                <div className="v5-buttons">
                    <span>{tr(vi, 'Edit observed y values', 'Sửa các giá trị y quan sát')}</span>
                    {observations.map((v, i) => (
                        <input
                            key={i}
                            aria-label={`y${i + 1}`}
                            className="v5-coordinate-input"
                            value={v}
                            onChange={(e) =>
                                setObservations((old) =>
                                    old.map((x, j) => (j === i ? e.target.value : x))
                                )
                            }
                        />
                    ))}
                    <button
                        className="secondary"
                        disabled={!observations.every(validRational)}
                        onClick={() => onVectorEdit(observations)}
                    >
                        {tr(vi, 'Recalculate in Java', 'Tính lại bằng Java')}
                    </button>
                </div>
            )}
            <Playback vi={vi}>
                {({ t, compare, labels }) => (
                    <div className="v5-two">
                        {reg && <RegressionPlot a={a} b={b} fit={fit} x={x} t={t} vi={vi} />}
                        {drawable(m) ? (
                            <CoordinateScene
                                vi={vi}
                                dim={m}
                                title={tr(
                                    vi,
                                    'Projection in observation space',
                                    'Phép chiếu trong không gian quan sát'
                                )}
                                labels={labels}
                                extentPoints={[b, fit]}
                                vectors={[
                                    arrow(b, 'b', blue),
                                    arrow(fit, 'b̂', teal),
                                    arrow(b, t === 1 ? 'r' : '', red, { from: mix(b, fit, t) }),
                                    ...(compare
                                        ? [
                                              arrow(mix(b, fit, t), 'projection', orange, {
                                                  opacity: 0.65
                                              })
                                          ]
                                        : [])
                                ]}
                                segments={[
                                    { a: zero(m), b: fit, color: teal, dashed: true },
                                    ...a[0].map((_, j) => ({
                                        a: zero(m),
                                        b: column(a, j),
                                        color: purple,
                                        opacity: 0.5
                                    }))
                                ]}
                            />
                        ) : (
                            <div className="v5-stage">
                                <h3>
                                    ℝ<sup>{m}</sup>
                                </h3>
                                <p>
                                    {tr(
                                        vi,
                                        'Use algebra for the projection in higher dimensions.',
                                        'Dùng đại số để biểu diễn phép chiếu ở số chiều cao.'
                                    )}
                                </p>
                                {panel(
                                    'b̂',
                                    section(state, 'fitted').map((v) => [v])
                                )}
                                {panel(
                                    'r',
                                    section(state, 'residual').map((v) => [v])
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Playback>
            <p>
                {tr(
                    vi,
                    'The residual is perpendicular to every column of A, not necessarily to the regression line in the data plot.',
                    'Phần dư vuông góc với mọi cột của A, không nhất thiết vuông góc với đường hồi quy trên đồ thị dữ liệu.'
                )}
            </p>
            <p>
                <VectorText value={'A\u1D40@v(r) \u2248 '} /> ≈ (
                {label(a[0].map((_, j) => dot(column(a, j), r)))}) ·{' '}
                {tr(vi, 'Sum of squared errors', 'Tổng bình phương sai số')}:{' '}
                <Fraction value={section(state, 'squaredError')} />
            </p>
        </>
    );
}
function RegressionPlot({ a, b, fit, x, t, vi }) {
    const xs = a.map((r) => r[1]),
        lo = Math.min(...xs),
        hi = Math.max(...xs),
        span = Math.max(1, hi - lo),
        left = lo - 0.2 * span,
        right = hi + 0.2 * span;
    const ys = [...b, ...fit, x[0] + x[1] * left, x[0] + x[1] * right],
        min = Math.min(...ys),
        max = Math.max(...ys),
        pad = Math.max(1, max - min) * 0.15;
    const px = (v) => 55 + ((v - left) / (right - left)) * 430,
        py = (v) => 310 - ((v - min + pad) / (max - min + 2 * pad)) * 270;
    return (
        <figure className="v5-scene">
            <figcaption>
                {tr(vi, 'Regression in data coordinates', 'Hồi quy trong hệ tọa độ dữ liệu')}
            </figcaption>
            <svg viewBox="0 0 540 380" role="img" aria-label="Regression plot">
                {Array.from({ length: 6 }, (_, i) => {
                    const xv = left + (i * (right - left)) / 5,
                        yv = min - pad + (i * (max - min + 2 * pad)) / 5;
                    return (
                        <g key={i}>
                            <line
                                x1={px(xv)}
                                x2={px(xv)}
                                y1="40"
                                y2="310"
                                className="v5-gridline"
                            />
                            <text x={px(xv)} y="330" textAnchor="middle" className="v5-tick">
                                {Number(xv.toPrecision(3))}
                            </text>
                            <line
                                x1="55"
                                x2="485"
                                y1={py(yv)}
                                y2={py(yv)}
                                className="v5-gridline"
                            />
                            <text x="49" y={py(yv) + 3} textAnchor="end" className="v5-tick">
                                {Number(yv.toPrecision(3))}
                            </text>
                        </g>
                    );
                })}
                <path d="M55 40V310H485" className="v5-axis" fill="none" />
                <text x="495" y="330" className="v5-axis-label">
                    x
                </text>
                <text x="35" y="32" className="v5-axis-label">
                    y
                </text>
                <line
                    x1={px(left)}
                    y1={py(x[0] + x[1] * left)}
                    x2={px(right)}
                    y2={py(x[0] + x[1] * right)}
                    stroke={teal}
                    strokeWidth="3"
                />
                {xs.map((v, i) => (
                    <g key={i}>
                        <line
                            x1={px(v)}
                            x2={px(v)}
                            y1={py(b[i])}
                            y2={py(b[i] + (fit[i] - b[i]) * t)}
                            stroke={red}
                            strokeWidth="2"
                            strokeDasharray="4 3"
                        />
                        <circle cx={px(v)} cy={py(b[i])} r="5" fill={blue} />
                        <circle cx={px(v)} cy={py(fit[i])} r="3" fill={teal} />
                    </g>
                ))}
            </svg>
            <p>
                ŷ ≈ {Number(x[0].toPrecision(4))} + ({Number(x[1].toPrecision(4))})x
            </p>
            <small>
                {tr(
                    vi,
                    'Blue: observations · Green: fitted line · Red: residuals',
                    'Xanh dương: dữ liệu · Xanh lá: đường hồi quy · Đỏ: phần dư'
                )}
            </small>
        </figure>
    );
}

export function CRLab({ state, vi }) {
    const C = section(state, 'C', 'matrix'),
        R = section(state, 'R', 'matrix'),
        A = section(state, 'reconstructed', 'matrix');
    const c = mat(C),
        r = mat(R),
        m = c.length,
        k = r.length,
        n = r[0].length;
    const [j, setJ] = useState(0),
        col = column(r, j),
        target = column(mat(A), j),
        parts = col.map((v, i) => scale(column(c, i), v));
    return (
        <>
            <h3>{tr(vi, 'CR: reconstruct every column', 'CR: tái tạo từng cột')}</h3>
            <div className="v5-three">
                {panel(`C (${m}×${k})`, C)}
                {panel(`R (${k}×${n})`, R)}
                {panel('CR = A', A)}
            </div>
            <div className="v5-map-flow">
                <span>
                    ℝ<sup>{n}</sup>
                </span>
                <span>R →</span>
                <span>
                    ℝ<sup>{k}</sup>
                </span>
                <span>C →</span>
                <span>
                    ℝ<sup>{m}</sup>
                </span>
            </div>
            <p>
                {tr(
                    vi,
                    'C contains independent original columns. Each column of R supplies the weights needed to reconstruct a column of A.',
                    'C gồm các cột độc lập của ma trận gốc. Mỗi cột R chứa hệ số để tái tạo một cột A.'
                )}
            </p>
            <label>
                {tr(vi, 'Column to reconstruct', 'Cột cần tái tạo')}{' '}
                <select value={j} onChange={(e) => setJ(Number(e.target.value))}>
                    {Array.from({ length: n }, (_, i) => (
                        <option key={i} value={i}>
                            {i + 1}
                        </option>
                    ))}
                </select>
            </label>
            <p className="v5-equation">
                <VectorSymbol subscript={j + 1}>a</VectorSymbol>
                {' = '}
                {R.map((row, i) => (
                    <React.Fragment key={i}>
                        {i > 0 ? ' + ' : ''}(<Fraction value={row[j]} />)
                        <VectorSymbol subscript={i + 1}>c</VectorSymbol>
                    </React.Fragment>
                ))}
            </p>
            <Playback key={j} vi={vi} count={k}>
                {({ index, labels, compare }) => {
                    const sum = parts.slice(0, index).reduce(add, zero(m));
                    return (
                        <>
                            <div className="v5-three">
                                {panel(
                                    `R[:,${j + 1}]`,
                                    R.map((row) => [row[j]])
                                )}
                                {panel(
                                    tr(vi, 'Current coefficients', 'Hệ số hiện tại'),
                                    R.map((row, i) => [i < index ? row[j] : '0'])
                                )}
                                {panel(
                                    `A[:,${j + 1}]`,
                                    A.map((row) => [row[j]])
                                )}
                            </div>
                            {drawable(m) && (
                                <CoordinateScene
                                    vi={vi}
                                    dim={m}
                                    labels={labels}
                                    title={tr(
                                        vi,
                                        'Linear combination of C columns',
                                        'Tổ hợp tuyến tính các cột C'
                                    )}
                                    extentPoints={[
                                        target,
                                        ...parts.reduce(
                                            (arr, p) => [...arr, add(arr.at(-1), p)],
                                            [zero(m)]
                                        )
                                    ]}
                                    vectors={[
                                        ...parts.slice(0, index).map((p, i) => {
                                            const from = parts.slice(0, i).reduce(add, zero(m));
                                            return arrow(
                                                add(from, p),
                                                `r${i + 1}c${i + 1}`,
                                                palette[i % palette.length],
                                                { from }
                                            );
                                        }),
                                        arrow(sum, 'sum', teal),
                                        ...(compare
                                            ? [arrow(target, 'a', blue, { dashed: true })]
                                            : [])
                                    ]}
                                />
                            )}
                        </>
                    );
                }}
            </Playback>
        </>
    );
}

export function SolveLab({ state, vi }) {
    const a = mat(state.matrix),
        b = vec(state.second[0]),
        m = a.length,
        n = a[0].length,
        raw = section(state, 'particular', 'vector'),
        status = section(state, 'status'),
        kernel = basis(state, 'kernel');
    const [k, setK] = useState(0);
    const x = raw ? add(vec(raw), scale(kernel[0] || zero(n), k)) : null;
    const lines =
        n === 2
            ? a
                  .map((row, i) => {
                      const length = norm(row);
                      if (!length) return null;
                      const point = scale(row, b[i] / (length * length)),
                          direction = scale([-row[1], row[0]], 1 / length);
                      return { point, direction, color: palette[i % palette.length] };
                  })
                  .filter(Boolean)
            : [];
    const radius = Math.max(2, ...lines.map((l) => norm(l.point)), raw ? norm(vec(raw)) : 0) * 2;
    const segments = lines.map((l) => ({
        a: sub(l.point, scale(l.direction, radius)),
        b: add(l.point, scale(l.direction, radius)),
        color: l.color
    }));
    return (
        <>
            <h3>
                <VectorText
                    value={tr(
                        vi,
                        'A@v(x) = @v(b): input and output',
                        'A@v(x) = @v(b): đầu vào và đầu ra'
                    )}
                />
            </h3>
            <p>
                {status === 'INCONSISTENT'
                    ? tr(
                          vi,
                          'No exact solution: b is outside the column space. Least squares can find the closest attainable output.',
                          'Vô nghiệm: b nằm ngoài không gian cột. Bình phương tối thiểu tìm đầu ra khả thi gần nhất.'
                      )
                    : kernel.length
                      ? tr(
                            vi,
                            'Infinitely many solutions: add any vector in the null space.',
                            'Vô số nghiệm: cộng thêm vector bất kỳ trong kernel.'
                        )
                      : tr(
                            vi,
                            'Unique solution: the kernel is trivial.',
                            'Nghiệm duy nhất: kernel chỉ chứa vector không.'
                        )}
            </p>
            {raw && kernel.length > 0 && (
                <label className="v5-slider">
                    {tr(vi, 'Null-space coefficient', 'Hệ số kernel')}: {k}
                    <input
                        type="range"
                        min="-3"
                        max="3"
                        step=".25"
                        value={k}
                        onChange={(e) => setK(Number(e.target.value))}
                    />
                </label>
            )}
            <div className="v5-two">
                {drawable(n) && (x || segments.length > 0) && (
                    <CoordinateScene
                        vi={vi}
                        dim={n}
                        title={tr(vi, 'Solution space', 'Không gian nghiệm')}
                        segments={segments}
                        vectors={[
                            ...(x ? [arrow(vec(raw), 'x₀', blue), arrow(x, 'x', teal)] : []),
                            ...kernel.map((v, i) => arrow(v, `N${i + 1}`, purple))
                        ]}
                    />
                )}
                {drawable(m) && (
                    <CoordinateScene
                        vi={vi}
                        dim={m}
                        title={tr(vi, 'Output space', 'Không gian đầu ra')}
                        vectors={[
                            arrow(b, 'b', blue),
                            ...a[0].map((_, j) =>
                                arrow(column(a, j), `a${j + 1}`, orange, { opacity: 0.55 })
                            ),
                            ...(x ? [arrow(mul(a, x), 'Ax', teal)] : [])
                        ]}
                    />
                )}
            </div>
        </>
    );
}
