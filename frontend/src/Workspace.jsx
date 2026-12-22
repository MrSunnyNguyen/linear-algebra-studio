import React from 'react';
import { AnswerDisplay, WorkedSolution, VisualResult, MathLine } from './Learning.jsx';

import { operations, groups, labels, operationTitle, operationReason } from './catalog.js';

import { rationalValue, format, valid } from './api.js';
import ExploreLab from './visualization/v5/ExploreV5.jsx';

import MatrixComparison from './components/MatrixComparison.jsx';

import VectorSymbol, { VectorText } from './components/VectorSymbol.jsx';

const isComparison = id => id === 'matrix-equal' || id === 'vector-equal';
const clone = (m) => m && m.map((row) => [...row]);
const pack = (m) => m.map((row) => row.map(rationalValue));

function Editor({ name, matrix, vector, change, vi }) {
    function resize(axis, delta) {
        const size = axis === 'row' ? matrix.length : matrix[0].length;
        if (size + delta < 1 || size + delta > 8) return;
        change(
            axis === 'row'
                ? delta > 0
                    ? [...matrix, Array(matrix[0].length).fill('0')]
                    : matrix.slice(0, -1)
                : matrix.map((row) => (delta > 0 ? [...row, '0'] : row.slice(0, -1)))
        );
    }

    function moveToCell(currentInput, row, col) {
        const grid = currentInput.closest('.editor-grid');

        if (!grid) {
            return;
        }

        const nextInput = grid.querySelector(`input[data-row="${row}"][data-col="${col}"]`);

        if (!nextInput) {
            return;
        }

        // Remove the old highlight first.
        grid.querySelectorAll('input[data-matrix-nav-selected="true"]').forEach((input) => {
            delete input.dataset.matrixNavSelected;
        });

        nextInput.focus();

        // Highlight the newly entered cell.
        nextInput.dataset.matrixNavSelected = 'true';

        requestAnimationFrame(() => {
            nextInput.select();
        });
    }

    function handleMatrixKeyDown(event, row, col) {
        const input = event.currentTarget;
        const value = input.value ?? '';

        const start = input.selectionStart ?? 0;
        const end = input.selectionEnd ?? start;

        const rows = matrix.length;
        const cols = matrix[0].length;

        const navSelected = input.dataset.matrixNavSelected === 'true';

        // The user has just entered this cell from another cell.
        if (navSelected) {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();

                delete input.dataset.matrixNavSelected;

                input.setSelectionRange(0, 0);
                return;
            }

            if (event.key === 'ArrowRight') {
                event.preventDefault();

                delete input.dataset.matrixNavSelected;

                input.setSelectionRange(value.length, value.length);
                return;
            }

            if (event.key === 'ArrowUp') {
                if (row > 0) {
                    event.preventDefault();
                    moveToCell(input, row - 1, col);
                }

                return;
            }

            if (event.key === 'ArrowDown') {
                if (row < rows - 1) {
                    event.preventDefault();
                    moveToCell(input, row + 1, col);
                }

                return;
            }

            // Typing replaces the whole selected cell value.
            if (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete') {
                delete input.dataset.matrixNavSelected;
                return;
            }
        }

        // LEFT: move through characters first.
        if (event.key === 'ArrowLeft') {
            if (start !== end) {
                return;
            }

            if (start > 0) {
                return;
            }

            if (col > 0) {
                event.preventDefault();
                moveToCell(input, row, col - 1);
            }

            return;
        }

        // RIGHT: move through characters first.
        if (event.key === 'ArrowRight') {
            if (start !== end) {
                return;
            }

            if (end < value.length) {
                return;
            }

            if (col < cols - 1) {
                event.preventDefault();
                moveToCell(input, row, col + 1);
            }

            return;
        }

        // UP/DOWN change rows immediately.
        if (event.key === 'ArrowUp') {
            if (row > 0) {
                event.preventDefault();
                moveToCell(input, row - 1, col);
            }

            return;
        }

        if (event.key === 'ArrowDown') {
            if (row < rows - 1) {
                event.preventDefault();
                moveToCell(input, row + 1, col);
            }
        }
    }

    return (
        <div className="sub-editor">
            <div className="panel-heading">
                <strong>
                    {vector && ['u', 'v', 'b', 'x'].includes(name) ? (
                        <VectorSymbol>{name}</VectorSymbol>
                    ) : (
                        name
                    )}
                </strong>

                <span className="dimension-label">
                    {matrix.length} × {matrix[0].length}
                </span>
            </div>
            <div className="editor-tools">
                {(!vector ? ['row', 'col'] : ['col']).map((axis) => (
                    <div className="counter" key={axis}>
                        <button
                            type="button"
                            onClick={() => resize(axis, -1)}
                            aria-label={`${name} ${axis} minus`}
                        >
                            −
                        </button>
                        <strong className="axis-label">
                            {axis === 'row'
                                ? vi
                                    ? 'Hàng'
                                    : 'Rows'
                                : vector
                                  ? vi
                                      ? 'Chiều'
                                      : 'Dim'
                                  : vi
                                    ? 'Cột'
                                    : 'Cols'}
                        </strong>
                        <button
                            type="button"
                            onClick={() => resize(axis, 1)}
                            aria-label={`${name} ${axis} plus`}
                        >
                            +
                        </button>
                    </div>
                ))}
            </div>
            <div className="matrix-scroll">
                <div
                    className="editor-grid"
                    style={{
                        gridTemplateColumns: `repeat(${matrix[0].length},minmax(54px,1fr))`
                    }}
                >
                    {matrix.flatMap((row, i) =>
                        row.map((value, j) => (
                            <input
                                key={`${i}-${j}`}
                                aria-label={`${name} ${i + 1},${j + 1}`}
                                data-row={i}
                                data-col={j}
                                maxLength={24}
                                aria-invalid={!valid(value)}
                                value={value}
                                onKeyDown={(event) => handleMatrixKeyDown(event, i, j)}
                                onBlur={(event) => {
                                    delete event.currentTarget.dataset.matrixNavSelected;
                                }}
                                onChange={(e) =>
                                    change(
                                        matrix.map((r, ri) =>
                                            ri === i
                                                ? r.map((x, ci) => (ci === j ? e.target.value : x))
                                                : r
                                        )
                                    )
                                }
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default class Workspace extends React.Component {
    constructor(props) {
        super(props);
        this.generation = 0;
        this.state = this.initial(
            operations.find((op) => op.id === props.initialOperation && op.group === props.page) ||
                operations.find((op) => op.group === props.page)
        );
        if(props.transferSeed)Object.assign(this.state,{matrix:clone(props.transferSeed.matrix),second:clone(props.transferSeed.second)});
    }

    componentDidMount(){
        this.unregister=this.props.model?.registerWorkspace(()=>({...operations.find(o=>o.id===this.state.id),matrix:this.state.matrix,second:this.state.second}));
    }

    initial(op) {
        return {
            id: op.id,
            matrix: clone(op.matrix),
            second: clone(op.second),
            scalar: op.scalar,
            result: null,
            error: '',
            busy: false,
            comparisonOriginal: null
        };
    }

    componentWillUnmount() {
        this.unregister?.();
        this.generation++;
    }

    choose(id) {
        const target=operations.find(op=>op.id===id);
        if(id===this.state.id){
            this.generation++;
            this.setState(this.initial(target));
            return;
        }
        const apply=choice=>{
            this.generation++;
            this.setState({...this.initial(target),...(choice?{matrix:clone(choice.matrix),second:clone(choice.second)}:{})});
        };
        if(this.props.model)this.props.model.requestTransfer({...operations.find(o=>o.id===this.state.id),matrix:this.state.matrix,second:this.state.second},target,apply);
        else apply(null);
    }

    edit(update) {
        this.generation++;

        this.setState({
            ...update,
            result: null,
            error: '',
            busy: false,
            comparisonOriginal: null
        });
    }

    changeComparison(action) {
        const s = this.state;

        if (!isComparison(s.id) || s.busy || !s.comparisonOriginal) {
            return;
        }

        let matrix = clone(s.matrix);
        let second = clone(s.second);

        if (action === 'copy-b-to-a') {
            matrix = clone(s.second);
        } else if (action === 'copy-a-to-b') {
            second = clone(s.matrix);
        } else if (action === 'original') {
            matrix = clone(s.comparisonOriginal.matrix);
            second = clone(s.comparisonOriginal.second);
        } else {
            return;
        }

        this.generation++;

        this.setState(
            {
                matrix,
                second,
                result: null,
                error: '',
                busy: false
            },
            () => this.run()
        );
    }

    async run() {
        const state = this.state;
        const token = ++this.generation;

        const comparisonOriginal =
            isComparison(state.id)
                ? state.comparisonOriginal || {
                      matrix: clone(state.matrix),
                      second: clone(state.second)
                  }
                : null;

        this.setState({
            busy: true,
            error: '',
            result: null,
            comparisonOriginal
        });

        try {
            const body = { matrix: pack(state.matrix) };
            if (state.second) body.second = pack(state.second);
            if (state.scalar !== null) body.scalar = rationalValue(state.scalar);
            const response = await fetch(`/api/studio/${state.id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const result = await response.json();
            if (!response.ok || !result.success)
                throw new Error(result.message || 'Calculation failed.');
            if (token === this.generation) this.setState({ result, busy: false });
        } catch (error) {
            if (token === this.generation) this.setState({ error: error.message, busy: false });
        }
    }
    render() {
        const { page, lang, mode, t } = this.props;
        const vi = lang === 'vi',
            s = this.state,
            op = operations.find((o) => o.id === s.id),
            group = groups.find((g) => g[0] === page);
        const invalid =
            [...s.matrix, ...(s.second || [])].some((r) => r.some((x) => !valid(x))) ||
            (s.scalar !== null && !valid(s.scalar));
        const square = ['inverse', 'determinant', 'eigen', 'eigenspace', 'identity'].includes(s.id);
        let dimensionError = square && s.matrix.length !== s.matrix[0].length;
        if (s.second && ['add', 'subtract', 'matrix-space'].includes(s.id))
            dimensionError ||=
                s.matrix.length !== s.second.length || s.matrix[0].length !== s.second[0].length;
        if (s.second && ['multiply', 'compose', 'transform-batch'].includes(s.id))
            dimensionError ||= s.matrix[0].length !== s.second.length;
        if (s.second && ['solve', 'least-squares', 'span'].includes(s.id))
            dimensionError ||= s.matrix.length !== s.second[0].length;
        if (s.second && ['transform', 'abstract-map'].includes(s.id))
            dimensionError ||= s.matrix[0].length !== s.second[0].length;
        if (s.second && ['vector-add', 'vector-subtract', 'dot', 'cross'].includes(s.id))
            dimensionError ||= s.matrix[0].length !== s.second[0].length;
        if (s.id === 'cross') dimensionError ||= s.matrix[0].length !== 3;
        if (s.id === 'eigen') dimensionError ||= s.matrix.length !== 2;
        return (
            <div className="lab-page" data-calculated={!!s.result} data-operation={s.id}>
                <div className="page-heading">
                    <h1>{group[vi ? 2 : 1]}</h1>
                    <p>
                        {vi
                            ? 'Tính toán bằng thư viện Java với phân số chính xác.'
                            : 'Compute with the original Java library and exact fractions.'}
                    </p>
                </div>

                <div className="operation-tabs">
                    {operations
                        .filter((o) => o.group === page)
                        .map((o) => (
                            <button
                                key={o.id}
                                className={o.id === s.id ? 'selected' : ''}
                                onClick={() => { if(o.id!==s.id)this.choose(o.id); }}
                            >
                                <VectorText value={operationTitle(o, lang)} />
                            </button>
                        ))}
                </div>

                <div className="calculator-layout">
                    <section className="panel">
                        <span className="section-kicker">01 / {vi ? 'Dữ liệu' : 'Inputs'}</span>
                        <h2>
                            <VectorText value={operationTitle(op, lang)} />
                        </h2>
                        <p className="muted">{t.inputHint}</p>
                        <Editor
                            name={
                                op.id.startsWith('polynomial') && op.vector
                                    ? 'p'
                                    : op.vector
                                      ? 'u'
                                      : 'A'
                            }

                            matrix={s.matrix}
                            vector={op.vector}
                            vi={vi}
                            change={(matrix) => this.edit({ matrix })}
                        />
                        {s.id === 'transform' && (
                            <div className="editor-tools">
                                {[
                                    [
                                        vi ? 'Quay 90°' : 'Rotate 90°',
                                        [
                                            ['0', '-1'],
                                            ['1', '0']
                                        ]
                                    ],
                                    [
                                        vi ? 'Co giãn' : 'Scale',
                                        [
                                            ['2', '0'],
                                            ['0', '1']
                                        ]
                                    ],
                                    [
                                        vi ? 'Phản xạ' : 'Reflect',
                                        [
                                            ['1', '0'],
                                            ['0', '-1']
                                        ]
                                    ],
                                    [
                                        vi ? 'Biến dạng' : 'Shear',
                                        [
                                            ['1', '1'],
                                            ['0', '1']
                                        ]
                                    ]
                                ].map(([name, matrix]) => (
                                    <button
                                        key={name}
                                        className="secondary"
                                        onClick={() => this.edit({ matrix, second: [['1', '2']] })}
                                    >
                                        {name}
                                    </button>
                                ))}
                            </div>
                        )}
                        {s.second && (
                            <Editor
                                name={
                                    op.id.startsWith('row-')
                                        ? vi
                                            ? 'Chi so hang'
                                            : 'Row indices'
                                        : op.id === 'polynomial'
                                          ? 'q'
                                          : op.id === 'abstract-map'
                                            ? '[p]'
                                            : op.secondVector
                                              ? ['solve', 'least-squares', 'span'].includes(op.id)
                                                  ? 'b'
                                                  : 'v'
                                              : 'B'
                                }
                                matrix={s.second}
                                vector={op.secondVector}
                                vi={vi}
                                change={(second) => this.edit({ second })}
                            />
                        )}
                        {s.scalar !== null && (
                            <label className="scalar-field">
                                {op.id === 'eigenspace' ? 'λ' : op.id === 'polynomial' ? 'x' : 'k'}
                                <input
                                    aria-label="Scalar"
                                    value={s.scalar}
                                    aria-invalid={!valid(s.scalar)}
                                    onChange={(e) => this.edit({ scalar: e.target.value })}
                                />
                            </label>
                        )}
                        <div className="editor-tools">
                            <button className="secondary" onClick={() => this.choose(s.id)}>
                                {t.example}
                            </button>
                            <button
                                className="secondary"
                                onClick={() =>
                                    this.edit({
                                        matrix: s.matrix.map((r) => r.map(() => '0')),
                                        second: s.second?.map((r) => r.map(() => '0')) || null,
                                        scalar: s.scalar === null ? null : '0'
                                    })
                                }
                            >
                                {t.reset}
                            </button>
                        </div>
                        {invalid && (
                            <p className="error" role="alert">
                                {t.invalid}
                            </p>
                        )}
                        {dimensionError && (
                            <p className="error" role="alert">
                                {vi
                                    ? 'Kích thước không phù hợp với phép toán đã chọn.'
                                    : 'Dimensions are incompatible with the selected operation.'}
                            </p>
                        )}
                        <button
                            className="primary calculate"
                            disabled={invalid || dimensionError || s.busy}
                            onClick={() => this.run()}
                        >
                            {s.busy ? t.calculating : t.calculate} →
                        </button>
                        {mode === 'explore' && !isComparison(s.id) && !s.result && !s.busy && (
                            <p className="notice">
                                {vi
                                    ? 'Bấm Tính toán để mở animation từ dữ liệu này.'
                                    : 'Calculate to open the animation laboratory for this input.'}
                            </p>
                        )}
                        {s.error && (
                            <p className="error" role="alert">
                                {vi ? 'Không thể tính: ' : ''}
                                {s.error}
                            </p>
                        )}
                    </section>
                    <section className="panel">
                        <span className="section-kicker">02 / {t.result}</span>
                        <h2>{t.result}</h2>
                        {s.result ? (
                            <div className="fragment">
                                {s.result.sections.map((section, i) => (
                                    <div className="answer-section" key={i}>
                                        <span className="field-label">
                                            {labels[lang][section.label] || section.label}
                                        </span>
                                        <AnswerDisplay section={section} vi={vi} />
                                    </div>
                                ))}
                                {mode !== 'explore' && !isComparison(s.id) && (
                                    <VisualResult op={op} state={s} vi={vi} />
                                )}
                            </div>
                        ) : (
                            <p className="empty">{t.waiting}</p>
                        )}
                    </section>
                </div>
                {mode === 'explore' && s.result && !isComparison(s.id) && (
                    <ExploreLab
                        op={op}
                        state={s}
                        vi={vi}
                        onVectorEdit={(v) => {
                            this.generation++;
                            this.setState(
                                { second: [v], result: null, error: '', busy: false },
                                () => this.run()
                            );
                        }}
                    />
                )}

                {isComparison(s.id) && s.comparisonOriginal && (
                    <MatrixComparison
                        a={s.matrix}
                        b={s.second}
                        vector={s.id === 'vector-equal'}
                        vi={vi}
                        busy={s.busy}
                        onAction={(action) => this.changeComparison(action)}
                    />
                )}

                {s.result ? (
                    <WorkedSolution op={op} state={s} lang={lang} />
                ) : (
                    <section className="panel concept">
                        <h2>{vi ? 'Công thức & ý nghĩa' : 'Formula & reasoning'}</h2>
                        <div className="formula">
                            <MathLine value={op.formula} />
                        </div>
                        <p>
                            <VectorText value={operationReason(op, lang)} />
                        </p>
                    </section>
                )}
            </div>
        );
    }
}

export function TopicCards({ model, lang }) {
    return (
        <div className="topic-grid">
            {groups.map((g) => (
                <button
                    className="topic-card panel"
                    key={g[0]}
                    onClick={() => model.navigate(g[0])}
                >
                    <span className="section-kicker">
                        {operations.filter((o) => o.group === g[0]).length}{' '}
                        {lang === 'vi' ? 'PHÉP TOÁN' : 'OPERATIONS'}
                    </span>
                    <h2>{g[lang === 'vi' ? 2 : 1]}</h2>
                    <span>{lang === 'vi' ? 'Mở công cụ' : 'Open workspace'} →</span>
                </button>
            ))}
        </div>
    );
}

