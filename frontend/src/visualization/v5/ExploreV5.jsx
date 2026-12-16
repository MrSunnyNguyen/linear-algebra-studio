import React, { useState } from 'react';
import ExploreLab from '../ExploreLab.jsx';
import ReductionAnimator from './ReductionAnimator.jsx';
import VectorSymbol, { VectorText } from '../../components/VectorSymbol.jsx';

import {
    MapLab,
    SubspaceLab,
    ProjectionLab,
    CRLab,
    SolveLab,
    AbstractPolynomialLab
} from './Labs.jsx';
import { traceReductions, tr, section, drawable, category, mat, safe, vec } from './math.js';
import {
    VectorLab,
    MatrixEntriesLab,
    ElementaryRowLab,
    vectorOps,
    entryOps,
    rowOps
} from './OperationLabs.jsx';
import './v5.css';

const maps = [
    'transform',
    'transform-batch',
    'eigen',
    'eigenspace',
    'determinant',
    'inverse',
    'multiply',
    'compose'
];
const spaces = [
    'spaces',
    'column-space',
    'row-space',
    'null-space',
    'left-null-space',
    'basis',
    'span',
    'independence'
];

const polynomialOps = ['abstract-map', 'polynomial', 'polynomial-basis', 'polynomial-scale'];

function supported(op, state) {
    const id = op.id,
        a = state.matrix,
        m = a.length,
        n = a[0].length;

    if (polynomialOps.includes(id)) return true;

    if (maps.includes(id) && !entryOps.includes(id)) return drawable(m) && drawable(n);

    if (entryOps.includes(id)) return true;

    if (spaces.includes(id) || ['least-squares', 'cr', 'solve'].includes(id) || rowOps.includes(id))
        return true;

    if (vectorOps.includes(id)) return drawable(n);

    return false;
}

function Lab({ op, state, vi, onVectorEdit }) {
    if (vectorOps.includes(op.id)) return <VectorLab {...{ op, state, vi }} />;
    if (rowOps.includes(op.id)) return <ElementaryRowLab {...{ op, state, vi }} />;
    if (entryOps.includes(op.id))
        return (
            <>
                {availableGeometry(op, state) && maps.includes(op.id) && (
                    <MapLab {...{ op, state, vi, onVectorEdit }} />
                )}
                <MatrixEntriesLab {...{ op, state, vi }} />
            </>
        );
    if (maps.includes(op.id)) return <MapLab {...{ op, state, vi, onVectorEdit }} />;
    if (spaces.includes(op.id)) return <SubspaceLab {...{ op, state, vi }} />;
    if (op.id === 'least-squares') return <ProjectionLab {...{ state, vi, onVectorEdit }} />;
    if (op.id === 'cr') return <CRLab {...{ state, vi }} />;
    if (op.id === 'solve') return <SolveLab {...{ state, vi }} />;
    if (polynomialOps.includes(op.id)) {
        return <AbstractPolynomialLab op={op} state={state} vi={vi} />;
    }
    return null;
}
function availableGeometry(op, state) {
    const m = state.matrix.length,
        n = state.matrix[0].length;

    if (op.id === 'abstract-map') return drawable(m) || drawable(n);

    if (op.id === 'polynomial-basis') return drawable(m);

    if (op.id === 'polynomial') return drawable(Math.max(n, state.second?.[0]?.length || 0));

    if (op.id === 'polynomial-scale') return drawable(n);

    if (rowOps.includes(op.id)) return false;
    if (vectorOps.includes(op.id)) return drawable(n);
    if (entryOps.includes(op.id)) {
        if (!maps.includes(op.id)) return false;
        if (['multiply', 'compose'].includes(op.id))
            return (
                drawable(m) && m === n && state.second.length === m && state.second[0].length === m
            );
        return drawable(m) && drawable(n);
    }
    if (op.id === 'least-squares')
        return drawable(m) || mat(state.matrix).every((r) => r.length === 2 && r[0] === 1);
    if (op.id === 'cr') return drawable(m);
    if (op.id === 'spaces' || op.id === 'solve') return drawable(m) || drawable(n);
    if (['row-space', 'null-space'].includes(op.id)) return drawable(n);
    if (spaces.includes(op.id)) return drawable(m);
    return supported(op, state);
}
function Explorer({ op, state, result, vi, onVectorEdit }) {
    const groups = result?.steps?.length
        ? [result.steps]
        : traceReductions(state?.result?.trace || '');
    const hasNew = !!op && supported(op, state);
    const geo = hasNew && availableGeometry(op, state);
    const type = result ? 'algebra' : category(op?.id, geo);
    const [view, setView] = useState('both');
    const choices = groups.length && hasNew && geo ? ['both', 'algebra', 'geometry'] : [];
    const showLab = hasNew && (!choices.length || view !== 'algebra');
    const showReduction = groups.length > 0 && (!choices.length || view !== 'geometry');
    return (
        <section className="panel explore-lab v5-lab">
            <div className="panel-heading">
                <div>
                    <span className="section-kicker">EXPLORE / v0.5</span>
                    <h2>{tr(vi, 'Mathematics in motion', 'Toán học chuyển động')}</h2>
                </div>
                <span className="dimension-label">
                    {!hasNew && !groups.length
                        ? tr(vi, 'Original view', 'Góc nhìn cũ')
                        : type === 'algebra'
                          ? tr(vi, 'Algebra', 'Đại số')
                          : type === 'geometry'
                            ? tr(vi, 'Geometry', 'Hình học')
                            : tr(vi, 'Both perspectives', 'Hai góc nhìn')}
                </span>
            </div>
            <p className="muted">
                {tr(
                    vi,
                    'Exact calculations come from Java. Animations are explanatory views of the input and result.',
                    'Java tính toán chính xác. Animation minh họa dữ liệu đầu vào và kết quả.'
                )}
            </p>
            {!!choices.length && (
                <div className="v5-buttons">
                    {choices.map((v) => (
                        <button
                            key={v}
                            className={view === v ? 'primary' : 'secondary'}
                            aria-pressed={view === v}
                            onClick={() => setView(v)}
                        >
                            {v === 'both'
                                ? tr(vi, 'Both', 'Cả hai')
                                : v === 'algebra'
                                  ? tr(vi, 'Algebra', 'Đại số')
                                  : tr(vi, 'Concept view', 'Góc nhìn khái niệm')}
                        </button>
                    ))}
                </div>
            )}
            {showLab && <Lab {...{ op, state, vi, onVectorEdit }} />}
            {showReduction && <ReductionAnimator groups={groups} vi={vi} />}
            {!hasNew && !groups.length && (
                <p className="notice">
                    {tr(
                        vi,
                        'This operation keeps its existing visualization. Result reveal is not a sequence of mathematical operations.',
                        'Phép toán này giữ visualization cũ. Hiện dần kết quả không phải là các bước biến đổi toán học.'
                    )}
                </p>
            )}
            {!hasNew && !groups.length && op && <ExploreLab {...{ op, state, vi, onVectorEdit }} />}
        </section>
    );
}
// Remount animation state only when the actual Java response changes.
export default function ExploreV5(props) {
    const response = props.result || props.state?.result;
    const ref = React.useRef({ response: null, key: 0 });
    if (ref.current.response !== response) ref.current = { response, key: ref.current.key + 1 };
    if (!response) return null;
    return <Explorer key={ref.current.key} {...props} />;
}
