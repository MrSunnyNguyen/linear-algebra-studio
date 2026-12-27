import { planAnswers } from './answerLayout.js';
import EntryGuide from './EntryGuide.jsx';
import VectorSketch from './VectorSketch.jsx';
import React from 'react';
import { AnswerDisplay, WorkedSolution, VisualResult } from './Learning.jsx';

import { operations, groups, labels, operationTitle } from './catalog.js';

import { rationalValue, format, valid } from './api.js';
import ExploreLab from './visualization/v5/ExploreV5.jsx';

import MatrixComparison from './components/MatrixComparison.jsx';

import VectorSymbol, { VectorText } from './components/VectorSymbol.jsx';

const isComparison = (id) => id === 'matrix-equal' || id === 'vector-equal';
const clone = (m) => m && m.map((row) => [...row]);
const pack = (m) => m.map((row) => row.map(rationalValue));

function Editor({ name, matrix, vector, change, vi, highlight }) {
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
                                data-source={highlight?.(i, j) || undefined}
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

export const operationGroups = {
    matrices: [
        ['Arithmetic', 'Phép tính cơ bản', ['add', 'subtract', 'multiply', 'scale']],
        ['Matrix forms', 'Dạng ma trận', ['transpose', 'identity', 'zero', 'matrix-equal']],
        ['Analysis', 'Phân tích', ['determinant', 'inverse', 'cr']],
        ['Row operations', 'Biến đổi hàng', ['row-swap', 'row-scale', 'row-replace']]
    ],
    spaces: [
        [
            'Subspaces',
            'Không gian con',
            ['spaces', 'column-space', 'row-space', 'null-space', 'left-null-space']
        ],
        ['Rank and dimension', 'Hạng và số chiều', ['rank', 'space-dimensions']],
        [
            'Bases and span',
            'Cơ sở và tập sinh',
            ['basis', 'independence', 'span', 'ambient-basis', 'spans-ambient', 'basis-of-span']
        ]
    ]
};

function operationOptions(page, lang) {
    const list = operations.filter((op) => op.group === page);
    const option = (op) => (
        <option key={op.id} value={op.id}>
            {op[lang]}
        </option>
    );
    const sections = operationGroups[page];
    if (!sections) return list.map(option);
    return (
        <>
            {sections.map(([en, vi, ids]) => (
                <optgroup key={en} label={lang === 'vi' ? vi : en}>
                    {list.filter((op) => ids.includes(op.id)).map(option)}
                </optgroup>
            ))}
            {list.filter((op) => !sections.some(([, , ids]) => ids.includes(op.id))).map(option)}
        </>
    );
}

function dimensionHint(id, vi) {
    if (id === 'eigen') return vi ? 'Chọn ma trận 2 × 2.' : 'Choose a 2 × 2 matrix.';
    if (id === 'cross')
        return vi ? 'Mỗi vector cần 3 thành phần.' : 'Use three components for each vector.';
    if (['inverse', 'determinant', 'eigenspace', 'identity'].includes(id))
        return vi
            ? 'Ma trận vuông cần có số hàng bằng số cột.'
            : 'A square matrix needs as many rows as columns.';
    if (['multiply', 'compose', 'transform-batch'].includes(id))
        return vi
            ? 'Số cột của ma trận thứ nhất phải bằng số hàng của ma trận thứ hai.'
            : 'Match the columns of the first matrix to the rows of the second.';
    if (['solve', 'least-squares', 'span'].includes(id))
        return vi
            ? 'Nhập một thành phần vector cho mỗi hàng của ma trận.'
            : 'Enter one vector component per matrix row.';
    if (['transform', 'abstract-map'].includes(id))
        return vi
            ? 'Nhập một thành phần vector cho mỗi cột của ma trận.'
            : 'Enter one vector component per matrix column.';
    if (['vector-add', 'vector-subtract', 'dot'].includes(id))
        return vi
            ? 'Hai vector cần có cùng số thành phần.'
            : 'Both vectors need the same number of components.';
    return vi
        ? 'Hai ma trận cần có cùng số hàng và cùng số cột.'
        : 'Both matrices need the same number of rows and columns.';
}

// Keep a useful rule beside short answers only if it reduces the actual gap.
// The hidden slot keeps its intrinsic height, so toggling never feeds back.
function AnswerRule({ op, state, lang }) {
    const ref = React.useRef(null);
    React.useLayoutEffect(() => {
        const slot = ref.current,
            layout = slot.closest('.calculator-layout');
        const [input, result] = layout.children;
        const measure = () => {
            const extra = slot.offsetHeight;
            const gap =
                input.offsetHeight - result.offsetHeight + (slot.dataset.fit === 'yes' ? extra : 0);
            const fits = input.offsetLeft !== result.offsetLeft && gap > extra * 0.65;
            slot.dataset.fit = fits ? 'yes' : 'no';
            slot.setAttribute('aria-hidden', String(!fits));
        };
        const observer = new ResizeObserver(measure);
        for (const el of [input, result, slot]) observer.observe(el);
        measure();
        return () => observer.disconnect();
    }, []);
    return (
        <div ref={ref} className="answer-rule">
            <EntryGuide {...{ op, state, lang }} />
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
        if (props.transferSeed)
            Object.assign(this.state, {
                matrix: clone(props.transferSeed.matrix),
                second: clone(props.transferSeed.second),
                scalar: props.transferSeed.scalar ?? this.state.scalar
            });
    }

    componentDidMount() {
        this.unregister = this.props.model?.registerWorkspace(() => ({
            ...operations.find((o) => o.id === this.state.id),
            matrix: this.state.matrix,
            second: this.state.second,
            scalar: this.state.scalar
        }));
    }

    initial(op) {
        return {
            id: op.id,
            entry: [0, 0],
            undo: null,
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
        const target = operations.find((op) => op.id === id);
        if (id === this.state.id) {
            this.generation++;
            this.setState({ ...this.initial(target), undo: this.snapshot() });
            return;
        }
        const apply = (choice) => {
            this.generation++;
            this.setState({
                ...this.initial(target),
                ...(choice ? { matrix: clone(choice.matrix), second: clone(choice.second) } : {})
            });
        };
        if (this.props.model)
            this.props.model.requestTransfer(
                {
                    ...operations.find((o) => o.id === this.state.id),
                    matrix: this.state.matrix,
                    second: this.state.second,
                    scalar: this.state.scalar
                },
                target,
                apply
            );
        else apply(null);
    }

    snapshot() {
        const { matrix, second, scalar } = this.state;
        return { matrix: clone(matrix), second: clone(second), scalar };
    }

    edit(update) {
        this.generation++;

        this.setState({
            undo: null,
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

        const comparisonOriginal = isComparison(state.id)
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
            op = operations.find((o) => o.id === s.id);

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
        const trace = !invalid && !dimensionError && ['add', 'subtract', 'multiply'].includes(s.id);
        const sections = s.result?.sections || [];
        const { sideBySide, primary } = planAnswers(s, sections, trace);
        const answer = (section, i) => (
            <div className="answer-section" key={i}>
                <span className="field-label">{labels[lang][section.label] || section.label}</span>
                <AnswerDisplay section={section} vi={vi} />
            </div>
        );
        const row = Math.min(s.entry[0], s.matrix.length - 1);
        const column = Math.min(s.entry[1], (s.second || s.matrix)[0].length - 1);
        const cell = (i, j) => i === row && j === column;
        return (
            <div className="lab-page" data-calculated={!!s.result} data-operation={s.id}>
                <label className="las-picker">
                    {vi ? 'Phép tính' : 'Operation'}
                    <select value={s.id} onChange={(e) => this.choose(e.target.value)}>
                        {operationOptions(page, lang)}
                    </select>
                </label>
                <div className="calculator-layout">
                    <section className="panel lab-input">
                        <h2>
                            <VectorText value={operationTitle(op, lang)} />
                        </h2>
                        <p className="muted">{t.inputHint}</p>
                        <div className={sideBySide ? 'input-pair' : 'input-stack'}>
                            <Editor
                                name={
                                    op.id.startsWith('polynomial') && op.vector
                                        ? 'p'
                                        : op.vector
                                          ? 'u'
                                          : 'A'
                                }
                                highlight={
                                    trace
                                        ? s.id === 'multiply'
                                            ? (i) => i === row
                                            : cell
                                        : undefined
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
                                            onClick={() =>
                                                this.edit({ matrix, second: [['1', '2']] })
                                            }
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
                                                ? 'Chỉ số hàng'
                                                : 'Row indices'
                                            : op.id === 'polynomial'
                                              ? 'q'
                                              : op.id === 'abstract-map'
                                                ? '[p]'
                                                : op.secondVector
                                                  ? ['solve', 'least-squares', 'span'].includes(
                                                        op.id
                                                    )
                                                      ? 'b'
                                                      : 'v'
                                                  : 'B'
                                    }
                                    highlight={
                                        trace
                                            ? s.id === 'multiply'
                                                ? (_, j) => j === column
                                                : cell
                                            : undefined
                                    }
                                    matrix={s.second}
                                    vector={op.secondVector}
                                    vi={vi}
                                    change={(second) => this.edit({ second })}
                                />
                            )}
                        </div>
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
                                        undo: this.snapshot(),
                                        matrix: s.matrix.map((r) => r.map(() => '0')),
                                        second: s.second?.map((r) => r.map(() => '0')) || null,
                                        scalar: s.scalar === null ? null : '0'
                                    })
                                }
                            >
                                {t.reset}
                            </button>
                            {s.undo && (
                                <button className="secondary" onClick={() => this.edit(s.undo)}>
                                    {vi ? 'Hoàn tác' : 'Undo'}
                                </button>
                            )}
                        </div>
                        {invalid && (
                            <p className="error" role="alert">
                                {t.invalid}
                            </p>
                        )}
                        {dimensionError && (
                            <p className="error" role="alert">
                                {dimensionHint(s.id, vi)}
                            </p>
                        )}
                        <button
                            className="primary calculate"
                            disabled={invalid || dimensionError || s.busy}
                            onClick={() => this.run()}
                        >
                            {s.busy ? t.calculating : t.calculate} →
                        </button>
                        {!s.result &&
                            !invalid &&
                            !dimensionError &&
                            ['vector-add', 'dot'].includes(s.id) &&
                            s.matrix[0].length === 2 && (
                                <a className="las-preview-link" href="#las-result">
                                    {vi ? 'Xem hình vector bên dưới ↓' : 'View vector diagram ↓'}
                                </a>
                            )}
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
                    <section className="panel" id="las-result" tabIndex={-1}>
                        <span className="las-sr" role="status">
                            {s.result ? t.result : ''}
                        </span>
                        <h2>{s.result ? t.result : vi ? 'Cách tính' : 'How it works'}</h2>
                        {!s.result && (
                            <EntryGuide
                                select={(entry) => this.setState({ entry })}
                                op={op}
                                state={s}
                                lang={lang}
                                ready={!invalid && !dimensionError}
                            />
                        )}
                        {!s.result &&
                            !invalid &&
                            !dimensionError &&
                            ['vector-add', 'dot'].includes(s.id) && (
                                <VectorSketch
                                    key={s.id}
                                    vi={vi}
                                    inputs={[s.matrix[0], s.second?.[0]]}
                                    dot={s.id === 'dot'}
                                />
                            )}
                        {s.result ? (
                            <div className="fragment">
                                {sections.slice(0, primary).map(answer)}
                                {!trace && <AnswerRule op={op} state={s} lang={lang} />}
                                {trace && (
                                    <EntryGuide
                                        select={(entry) => this.setState({ entry })}
                                        op={op}
                                        state={s}
                                        lang={lang}
                                        ready
                                    />
                                )}
                                <a className="solution-link" href="#worked-solution">
                                    {vi ? 'Xem lời giải từng bước ↓' : 'Read the worked solution ↓'}
                                </a>
                            </div>
                        ) : (
                            <p className="empty" role="status">
                                {s.busy
                                    ? t.calculating
                                    : s.error
                                      ? vi
                                          ? 'Chưa có kết quả. Hãy xem thông báo lỗi.'
                                          : 'No result yet. Check the error message.'
                                      : invalid
                                        ? t.invalidCells
                                        : dimensionError
                                          ? vi
                                              ? 'Hãy chỉnh kích thước trước khi tính.'
                                              : 'Adjust the dimensions before calculating.'
                                          : ['vector-add', 'dot'].includes(s.id) &&
                                              s.matrix[0].length === 2
                                            ? vi
                                                ? 'Hình minh họa 2D. Chọn Tính toán để xem kết quả chính xác.'
                                                : '2D preview. Select Calculate for the exact result.'
                                            : page === 'vectors'
                                              ? vi
                                                  ? 'Nhập các thành phần của vector rồi chọn Tính toán.'
                                                  : 'Enter the vector components, then select Calculate.'
                                              : vi
                                                ? 'Kiểm tra dữ liệu rồi chọn Tính toán.'
                                                : 'Check your inputs, then select Calculate.'}
                            </p>
                        )}
                    </section>
                </div>
                {sections.length > primary && (
                    <div
                        className="answer-continuation"
                        aria-label={vi ? 'Kết quả bổ sung' : 'Additional results'}
                        role="group"
                    >
                        {sections.slice(primary).map(answer)}
                    </div>
                )}
                {mode !== 'explore' && s.result && !isComparison(s.id) && (
                    <VisualResult op={op} state={s} vi={vi} />
                )}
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

                {s.result && <WorkedSolution op={op} state={s} lang={lang} />}
            </div>
        );
    }
}

export function TopicCards({ model, lang }) {
    const vi = lang === 'vi';
    const card = (page, count, title) => (
        <button className="topic-card panel" key={page} onClick={() => model.navigate(page)}>
            <span className="section-kicker">
                {count} {vi ? 'PHÉP TOÁN' : 'OPERATIONS'}
            </span>
            <h2>{title}</h2>
            <span>{vi ? 'Mở công cụ' : 'Open workspace'} →</span>
        </button>
    );

    return (
        <div className="topic-grid">
            {card('reduction', 2, vi ? 'Khử hàng ma trận' : 'Row reduction')}
            {groups.map(([page, en, vn]) =>
                card(page, operations.filter((o) => o.group === page).length, vi ? vn : en)
            )}
        </div>
    );
}
