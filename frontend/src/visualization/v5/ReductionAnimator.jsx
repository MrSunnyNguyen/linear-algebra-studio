import React, { useState } from 'react';
import { MathMatrix, MathLine } from '../../Learning.jsx';
import {
    formatRowSwap,
    formatRowScale,
    formatRowReplacement,
    formatRowTrace
} from '../../mathNotation.js';
import Playback from './Playback.jsx';
import { tr } from './math.js';
import VectorSymbol, { VectorText } from '../../components/VectorSymbol.jsx';

function operation(s, vi) {
    if (s.raw) return formatRowTrace(s.raw);
    switch (s.operation) {
        case 'SWAP':
            return formatRowSwap(s.targetRow, s.sourceRow);
        case 'SCALE':
            return formatRowScale(s.targetRow, s.factor);
        case 'REPLACE':
            return formatRowReplacement(s.sourceRow, s.targetRow, s.factor);
        default:
            return tr(vi, 'Initial matrix', 'Ma trận ban đầu');
    }
}
export default function ReductionAnimator({ groups, vi }) {
    const [selected, setSelected] = useState(0);
    const steps = groups[Math.min(selected, groups.length - 1)];
    if (!steps?.length) return null;
    return (
        <div className="v5-reduction">
            <h3>{tr(vi, 'Row operations in motion', 'Biến đổi hàng từng bước')}</h3>
            {groups.length > 1 && (
                <label>
                    {tr(vi, 'Reduction sequence', 'Lần khử hàng')}{' '}
                    <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>
                        {groups.map((g, i) => (
                            <option key={i} value={i}>
                                {i + 1} · {g[0].matrixAfter.length}×{g[0].matrixAfter[0].length}
                            </option>
                        ))}
                    </select>
                </label>
            )}
            <Playback
                key={selected}
                vi={vi}
                count={steps.length - 1}
                duration={Math.max(2000, (steps.length - 1) * 1300)}
            >
                {({ index, compare }) => {
                    const i = Math.min(index, steps.length - 1),
                        s = steps[i];
                    return (
                        <div className="v5-reduction-layout">
                            <div className="v5-stage">
                                {compare && (
                                    <>
                                        <span className="section-kicker">
                                            {tr(vi, 'Before', 'Trước')}
                                        </span>
                                        <MathMatrix
                                            rows={steps[Math.max(0, i - 1)].matrixAfter}
                                            divider={s.divider}
                                        />
                                    </>
                                )}
                                <span className="section-kicker">
                                    {tr(vi, 'Current matrix', 'Ma trận hiện tại')}
                                </span>
                                <div className="operation-label">
                                    <MathLine value={operation(s, vi)} />
                                </div>
                                <MathMatrix rows={s.matrixAfter} step={s} divider={s.divider} />
                                {s.operation === 'SWAP' && (
                                    <p className="muted">
                                        {tr(vi, 'Swapped rows', 'Hai hàng đổi chỗ')}: R
                                        {s.targetRow + 1}, R{s.sourceRow + 1}
                                    </p>
                                )}
                                {s.raw && (
                                    <p className="muted small">
                                        {tr(
                                            vi,
                                            'Recorded Java snapshot. Pivot metadata is not available in the text trace.',
                                            'Ảnh ma trận từ Java. Trace dạng chữ không chứa thông tin vị trí pivot chính xác.'
                                        )}
                                    </p>
                                )}
                            </div>
                            <ol className="v5-step-list">
                                {steps.map((step, j) => (
                                    <li
                                        key={j}
                                        aria-current={j === i ? 'step' : undefined}
                                        className={j === i ? 'v5-active-step' : ''}
                                    >
                                        <span>{j}</span>
                                        <MathLine value={operation(step, vi)} />
                                    </li>
                                ))}
                            </ol>
                        </div>
                    );
                }}
            </Playback>
        </div>
    );
}
