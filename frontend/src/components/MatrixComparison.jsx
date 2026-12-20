import React from 'react';
import { rationalValue } from '../api.js';
import { Fraction } from '../Learning.jsx';

const tr = (vi, en, vn) => (vi ? vn : en);

// Exact rational arithmetic using BigInt.
function abs(n) {
    return n < 0n ? -n : n;
}

function gcd(a, b) {
    a = abs(a);
    b = abs(b);

    while (b !== 0n) {
        [a, b] = [b, a % b];
    }

    return a;
}

function difference(a, b) {
    const x = rationalValue(a);
    const y = rationalValue(b);

    let numerator =
        BigInt(x.numerator) * BigInt(y.denominator) - BigInt(y.numerator) * BigInt(x.denominator);

    let denominator = BigInt(x.denominator) * BigInt(y.denominator);

    if (denominator < 0n) {
        numerator = -numerator;
        denominator = -denominator;
    }

    const divisor = gcd(numerator, denominator);

    return {
        numerator: String(numerator / divisor),
        denominator: String(denominator / divisor)
    };
}

function equalEntries(a, b) {
    return difference(a, b).numerator === '0';
}

function cellStatus(matrix, other, i, j) {
    if (other[i]?.[j] === undefined) {
        return 'missing';
    }

    return equalEntries(matrix[i][j], other[i][j]) ? 'match' : 'different';
}

function ComparisonGrid({ rows, title, getStatus, vi }) {
    return (
        <div className="matrix-comparison-card">
            <div className="panel-heading">
                <strong>{title}</strong>

                <span className="dimension-label">
                    {rows.length} {'\u00D7'} {rows[0].length}
                </span>
            </div>

            <div className="matrix-comparison-scroll">
                <div
                    className="matrix-comparison-grid"
                    style={{
                        gridTemplateColumns: `28px repeat(${rows[0].length}, minmax(54px, max-content))`
                    }}
                >
                    <span />

                    {rows[0].map((_, j) => (
                        <span key={`column-${j}`} className="matrix-comparison-index">
                            {j + 1}
                        </span>
                    ))}

                    {rows.map((row, i) => (
                        <React.Fragment key={i}>
                            <span className="matrix-comparison-index">{i + 1}</span>

                            {row.map((value, j) => {
                                const status = getStatus(i, j);

                                const description =
                                    status === 'match'
                                        ? tr(vi, 'Matching entry', 'Phần tử bằng nhau')
                                        : status === 'different'
                                          ? tr(vi, 'Different entry', 'Phần tử khác nhau')
                                          : tr(
                                                vi,
                                                'No corresponding entry',
                                                'Không có phần tử tương ứng'
                                            );

                                return (
                                    <div
                                        key={`${i}-${j}`}
                                        className={`matrix-comparison-cell ${status}`}
                                        title={`(${i + 1}, ${j + 1}): ${description}`}
                                    >
                                        <Fraction value={value} />
                                    </div>
                                );
                            })}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function MatrixComparison({ a, b, vi, busy, onAction }) {
    if (!a?.length || !b?.length) return null;

    const sameDimensions = a.length === b.length && a[0].length === b[0].length;

    const commonRows = Math.min(a.length, b.length);
    const commonCols = Math.min(a[0].length, b[0].length);

    const commonEntries = commonRows * commonCols;

    let matching = 0;

    for (let i = 0; i < commonRows; i++) {
        for (let j = 0; j < commonCols; j++) {
            if (equalEntries(a[i][j], b[i][j])) {
                matching++;
            }
        }
    }

    const different = commonEntries - matching;

    const missing = a.length * a[0].length + b.length * b[0].length - 2 * commonEntries;

    const equal = sameDimensions && different === 0;

    const delta = sameDimensions
        ? a.map((row, i) => row.map((value, j) => difference(value, b[i][j])))
        : null;

    return (
        <section className="panel matrix-comparison">
            <div className="panel-heading">
                <div>
                    <span className="section-kicker">MATRIX COMPARISON</span>

                    <h2>{tr(vi, 'Entry-by-entry comparison', 'So sánh từng phần tử')}</h2>
                </div>

                <span className={`matrix-comparison-result ${equal ? 'match' : 'different'}`}>
                    A {equal ? '=' : '\u2260'} B
                </span>
            </div>

            <p className="muted">
                {tr(
                    vi,
                    'Two matrices are equal if they have the same dimensions and every corresponding entry is equal.',
                    'Hai ma trận bằng nhau nếu chúng có cùng kích thước và mọi phần tử tương ứng đều bằng nhau.'
                )}
            </p>

            <div className="matrix-comparison-actions">
                <button
                    type="button"
                    className="secondary"
                    disabled={busy}
                    onClick={() => onAction('copy-b-to-a')}
                >
                    {tr(vi, 'Set A = B', 'Đặt A = B')}
                </button>

                <button
                    type="button"
                    className="secondary"
                    disabled={busy}
                    onClick={() => onAction('copy-a-to-b')}
                >
                    {tr(vi, 'Set B = A', 'Đặt B = A')}
                </button>

                <button
                    type="button"
                    className="secondary"
                    disabled={busy}
                    onClick={() => onAction('original')}
                >
                    {tr(vi, 'Reset to Original Matrices', 'Khôi phục ma trận ban đầu')}
                </button>
            </div>

            <div className="matrix-comparison-stats">
                <span className="match">
                    {matching} {tr(vi, 'matching', 'giống nhau')}
                </span>

                <span className="different">
                    {different} {tr(vi, 'different', 'khác nhau')}
                </span>

                {missing > 0 && (
                    <span className="missing">
                        {missing} {tr(vi, 'unpaired entries', 'phần tử không tương ứng')}
                    </span>
                )}
            </div>

            <div className="matrix-comparison-pair">
                <ComparisonGrid
                    rows={a}
                    title="Matrix A"
                    vi={vi}
                    getStatus={(i, j) => cellStatus(a, b, i, j)}
                />

                <ComparisonGrid
                    rows={b}
                    title="Matrix B"
                    vi={vi}
                    getStatus={(i, j) => cellStatus(b, a, i, j)}
                />
            </div>

            <div className="matrix-comparison-difference">
                {delta ? (
                    <>
                        <h3>{tr(vi, 'Difference matrix', 'Ma trận hiệu')}</h3>

                        <div className="formula">D = A {'\u2212'} B</div>

                        <ComparisonGrid
                            rows={delta}
                            title="D"
                            vi={vi}
                            getStatus={(i, j) =>
                                delta[i][j].numerator === '0' ? 'match' : 'different'
                            }
                        />

                        <p className="muted">
                            {equal
                                ? tr(
                                      vi,
                                      'The difference is a zero matrix. Therefore, A = B.',
                                      'Ma trận hiệu là ma trận không. Do đó, A = B.'
                                  )
                                : tr(
                                      vi,
                                      'Nonzero entries identify exactly where the matrices differ.',
                                      'Các phần tử khác 0 chỉ ra chính xác vị trí mà hai ma trận khác nhau.'
                                  )}
                        </p>
                    </>
                ) : (
                    <p className="notice">
                        {tr(
                            vi,
                            'The matrices have different dimensions. A and B are not equal, and A - B is undefined.',
                            'Hai ma trận có kích thước khác nhau. A và B không bằng nhau, đồng thời A - B không xác định.'
                        )}
                    </p>
                )}
            </div>
        </section>
    );
}
