import React from 'react';
import { MathMatrix, MathLine, ReductionVisual, Lessons } from './Learning.jsx';
import { translations } from './i18n.js';
import { format, valid } from './api.js';
import Workspace, { TopicCards } from './Workspace.jsx';
import { groups } from './catalog.js';
import ExploreLab from './visualization/v5/ExploreV5.jsx';
import ConceptMap from './visualization/v5/ConceptMap.jsx';
import Logo from './visualization/v5/Logo.jsx';
import { AudioSettings, TransferDialog } from './components/ReleaseControls.jsx';
import { useWinter, WinterScene } from './components/WinterScene.jsx';
import SecretCountdown from './components/SecretCountdown.jsx';
import BackToTop from './components/BackToTop.jsx';
import { formatRowSwap, formatRowScale, formatRowReplacement } from './mathNotation.js';
import AboutRelease from './components/AboutRelease.jsx';

function Icon({ name }) {
    const paths = {
        grid: 'M4 4h16v16H4z M4 12h16 M12 4v16',
        home: 'M3 10l9-7 9 7v11H3z M9 21v-8h6v8',
        steps: 'M4 6h2 M4 12h2 M4 18h2 M9 6h11 M9 12h11 M9 18h11',
        info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 11v6 M12 7h.01',
        settings:
            'M10 2h4l.6 2.5 2 .9 2.3-1.3 2.8 2.8-1.3 2.3.9 2L24 12l-2.7.8-.9 2 1.3 2.3-2.8 2.8-2.3-1.3-2 .9L14 22h-4l-.6-2.5-2-.9-2.3 1.3-2.8-2.8 1.3-2.3-.9-2L0 12l2.7-.8.9-2-1.3-2.3 2.8-2.8 2.3 1.3 2-.9L10 2z M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
        arrow: 'M5 12h14 M13 6l6 6-6 6',
        moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11',
        sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
        check: 'M5 12l5 5 9-10',
        book: 'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14',
        chart: 'M3 3v18h18 M5 16l5-5 4 3 6-8'
    };
    return (
        <svg
            aria-hidden="true"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d={paths[name] || paths.grid} />
        </svg>
    );
}

/// Updating catalog
import Changelog from './Changelog.jsx';
import { CURRENT_VERSION } from './releases.js';
import { DEADLINE } from './components/winterTime.js';
import { FORM_URL, GITHUB_URL } from './components/winter.js';

function Flag({ lang }) {
    return lang === 'vi' ? (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
            <rect width="30" height="20" fill="#da251d" />
            <path
                d="M15 3.8l1.45 4.1h4.3l-3.5 2.6 1.3 4.2-3.55-2.55-3.55 2.55 1.3-4.2-3.5-2.6h4.3z"
                fill="#ffff00"
            />
        </svg>
    ) : (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
            <rect width="30" height="20" fill="#fff" />
            {Array.from({ length: 7 }, (_, i) => (
                <rect
                    key={i}
                    x="0"
                    y={((i * 20) / 13) * 2}
                    width="30"
                    height={20 / 13}
                    fill="#b22234"
                />
            ))}
            <rect width="13" height={(20 * 7) / 13} fill="#3c3b6e" />
            {Array.from({ length: 50 }, (_, i) => (
                <circle
                    key={i}
                    cx={1.2 + (i % 6) * 2.1}
                    cy={1 + Math.floor(i / 6) * 1.13}
                    r=".35"
                    fill="white"
                />
            ))}
        </svg>
    );
}

function MatrixDisplay({ matrix, step }) {
    return <MathMatrix rows={matrix} step={step} />;
}

function Dimension({ label, axis, size, model }) {
    return (
        <div className="dimension">
            <span>{label}</span>
            <div className="counter">
                <button
                    aria-label={`${label} −`}
                    disabled={size === 1}
                    onClick={() => model.resize(axis, -1)}
                >
                    −
                </button>
                <strong>{size}</strong>
                <button
                    aria-label={`${label} +`}
                    disabled={size === 8}
                    onClick={() => model.resize(axis, 1)}
                >
                    +
                </button>
            </div>
        </div>
    );
}

function MatrixEditor({ state, model, t }) {
    const m = state.matrix;
    const invalid = m.some((row) => row.some((v) => !valid(v)));

    /*
     */

    function moveToCell(currentInput, row, col) {
        const grid = currentInput.closest('.editor-grid');

        if (!grid) {
            return;
        }

        const nextInput = grid.querySelector(`input[data-row="${row}"][data-col="${col}"]`);

        if (!nextInput) {
            return;
        }

        // Remove the navigation highlight from every previous cell.
        grid.querySelectorAll('input[data-matrix-nav-selected="true"]').forEach((input) => {
            delete input.dataset.matrixNavSelected;
        });

        nextInput.focus();

        // Mark only the newly entered cell.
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

        const rows = m.length;
        const cols = m[0].length;

        const navSelected = input.dataset.matrixNavSelected === 'true';

        /*
         * The user has just entered this cell from another cell.
         * Its value is logically selected.
         */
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

            /*
             * Printable character, Backspace, or Delete:
             * leave the browser's native selection active.
             * Typing will replace the entire old value.
             */
            if (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete') {
                delete input.dataset.matrixNavSelected;
                return;
            }
        }

        /*
         * LEFT:
         *
         * Let the browser move the caret while there are still
         * characters to the left.
         *
         * Only change cells when the caret reaches position 0.
         */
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

        /*
         * RIGHT:
         *
         * Let the browser move the caret through the current value.
         * Change cells only at the right boundary.
         */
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

        /*
         * UP / DOWN:
         * A single-line input has no vertical caret movement,
         * so these keys navigate directly between matrix rows.
         */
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
    /*  *    */

    return (
        <section className="panel editor">
            <div className="panel-heading">
                <div>
                    <span className="section-kicker">01 / {t.input}</span>
                    <h2>{t.input}</h2>
                </div>
                <span className="dimension-label">
                    {m.length} × {m[0].length}
                </span>
            </div>
            <p className="muted">{t.inputHint}</p>
            <div className="dimension-controls">
                <Dimension label={t.rows} axis="rows" size={m.length} model={model} />
                <Dimension label={t.columns} axis="columns" size={m[0].length} model={model} />
            </div>
            <div className="matrix-scroll">
                <div
                    className="editor-grid"
                    style={{
                        gridTemplateColumns: `repeat(${m[0].length}, minmax(64px, 1fr))`
                    }}
                >
                    {m.flatMap((row, i) =>
                        row.map((v, j) => (
                            <input
                                key={`${i}-${j}`}
                                aria-label={`A ${i + 1},${j + 1}`}

                                data-row={i}
                                data-col={j}
                                onKeyDown={(event) => handleMatrixKeyDown(event, i, j)}

                                onBlur={(event) => {
                                    delete event.currentTarget.dataset.matrixNavSelected;
                                }}

                                aria-invalid={!valid(v)}

                                title={!valid(v) ? t.invalid : undefined}
                                maxLength="25"
                                value={v}
                                onChange={(e) => model.cell(i, j, e.target.value)}
                            />
                        ))
                    )}
                </div>
            </div>
            {invalid && (
                <p className="error" role="alert">
                    {t.invalid}
                </p>
            )}
            <div className="editor-tools">
                <button className="secondary" onClick={() => model.example()}>
                    <Icon name="book" />
                    {t.example}
                </button>
                <button className="secondary" onClick={() => model.reset()}>
                    {t.reset}
                </button>
            </div>
            <label className="field-label" htmlFor="operation">
                {t.operation}
            </label>
            <select
                id="operation"
                value={state.operation}
                onChange={(e) => model.operation(e.target.value)}
            >
                <option value="rref">{t.rref}</option>
                <option value="ref">{t.ref}</option>
            </select>
            <button
                className="primary calculate"
                disabled={state.busy || invalid}
                onClick={() => model.run()}
            >
                {state.busy ? t.calculating : `${t.calculate} ${state.operation.toUpperCase()}`}
                <Icon name="arrow" />
            </button>
            {state.error && (
                <p className="error" role="alert">
                    {t[state.error]}
                </p>
            )}
        </section>
    );
}

function Result({ state, t }) {
    const r = state.result;
    function copy(event) {
        const button = event.currentTarget;
        const text = r.result.map((row) => row.map(format).join(' ')).join('\n');
        if (!navigator.clipboard) {
            button.textContent = t.copyFailed;
            return;
        }
        navigator.clipboard
            .writeText(text)
            .then(() => {
                button.textContent = t.copied;
            })
            .catch(() => {
                button.textContent = t.copyFailed;
            });
    }
    return (
        <section className="panel result">
            <div className="panel-heading">
                <div>
                    <span className="section-kicker">02 / {t.result}</span>
                    <h2>{t.result}</h2>
                </div>
                {r && (
                    <button className="text-button" onClick={copy}>
                        {t.copy}
                    </button>
                )}
            </div>
            {r ? (
                <div className="fragment">
                    {state.stale && (
                        <p className="notice" role="status">
                            {t.stale}
                        </p>
                    )}
                    <div className="result-matrix">
                        <MatrixDisplay matrix={r.result} />
                    </div>
                    <div className="metrics">
                        <div>
                            <span>{t.rank}</span>
                            <strong>{r.rank}</strong>
                        </div>
                        <div>
                            <span>{t.nullity}</span>
                            <strong>{r.nullity}</strong>
                        </div>
                    </div>
                    <div className="pivots">
                        <span>{t.pivots}</span>
                        <strong>
                            {r.pivotColumns.length
                                ? r.pivotColumns.map((x) => x + 1).join(', ')
                                : t.none}
                        </strong>
                    </div>
                    <div className="result-note">
                        <Icon name="check" />
                        <span>{r.operation === 'ref' ? t.refFinal : t.rrefFinal}</span>
                    </div>
                    <ReductionVisual result={r} vi={state.lang === 'vi'} />
                </div>
            ) : (
                <p className="empty">{t.waiting}</p>
            )}
        </section>
    );
}

function operationLabel(step, t) {
    switch (step.operation) {
        case 'INITIAL':
            return [t.initial, t.initialWhy];

        case 'SWAP':
            return [formatRowSwap(step.targetRow, step.sourceRow), t.swapWhy];

        case 'SCALE':
            return [formatRowScale(step.targetRow, step.factor), t.scaleWhy];

        case 'REPLACE':
            return [
                formatRowReplacement(step.sourceRow, step.targetRow, step.factor),
                t.replaceWhy
            ];

        default:
            return [String(step.operation), ''];
    }
}

function MatrixMap({ step, t }) {
    const m = step.matrixAfter,
        width = 60,
        height = 52;
    const pivotRow = step.operation === 'REPLACE' ? step.sourceRow : step.targetRow;
    return (
        <div className="matrix-map">
            <div className="map-title">
                <Icon name="chart" />
                {t.visual}
            </div>
            <svg
                role="img"
                aria-label={t.visual}
                viewBox={`0 0 ${m[0].length * width + 20} ${m.length * height + 20}`}
                style={{ maxWidth: Math.min(560, m[0].length * width + 20) }}
            >
                {m.flatMap((row, i) =>
                    row.map((v, j) => {
                        const pivot = i === pivotRow && j === step.pivotColumn;
                        const changed =
                            i === step.targetRow ||
                            (step.operation === 'SWAP' && i === step.sourceRow);
                        const text = format(v);
                        return (
                            <g key={`${i}-${j}`}>
                                <rect
                                    x={10 + j * width}
                                    y={10 + i * height}
                                    width={width - 5}
                                    height={height - 5}
                                    rx="5"
                                    className={
                                        pivot ? 'map-pivot' : changed ? 'map-changed' : 'map-cell'
                                    }
                                />
                                <text
                                    x={10 + j * width + (width - 5) / 2}
                                    y={10 + i * height + 28}
                                    textAnchor="middle"
                                    className="map-value"
                                    fontSize={text.length > 9 ? 8 : 15}
                                >
                                    {text.length > 14 ? text.slice(0, 11) + '…' : text}
                                    <title>{text}</title>
                                </text>
                            </g>
                        );
                    })
                )}
            </svg>
            <p className="muted">{t.visualHint}</p>
        </div>
    );
}

function Steps({ state, model, t }) {
    if (!state.result) return null;
    const vi = state.lang === 'vi',
        steps = state.result.steps;
    return (
        <section id="worked-solution" className="panel worked-paper">
            <span className="section-kicker">03 / {t.explain}</span>
            <h2>{t.steps}</h2>
            <p>{t.lessonText}</p>
            {steps.map((step, i) => {
                const [label, why] = operationLabel(step, t);
                return (
                    <article className="paper-step" key={i}>
                        <span className="step-number">{i + 1}</span>
                        <div>
                            <h3>{i === 0 ? t.initial : `${t.step} ${i}`}</h3>
                            <div className="operation-label">
                                <MathLine value={label} />
                            </div>
                            <p>{why}</p>
                            <MathMatrix rows={step.matrixAfter} step={step} />
                            {state.mode === 'explore' && <MatrixMap step={step} t={t} />}
                        </div>
                    </article>
                );
            })}
            <div className="result-note">
                <Icon name="check" />
                {state.result.operation === 'ref' ? t.refFinal : t.rrefFinal}
            </div>
        </section>
    );
}

function Overview({ t, model, releaseVersion }) {
    const pillars = [
        ['compute', 'computeText', 'grid'],
        ['explain', 'explainText', 'book'],
        ['visualize', 'visualizeText', 'chart']
    ];

    return (
        <section className="overview">
            <div className="hero">
                <div className="hero-heading">
                    <span className="section-kicker">LINEAR ALGEBRA STUDIO</span>

                    <span className="hero-version">v{releaseVersion}</span>
                </div>

                <h1>{t.hero}</h1>

                <p>{t.heroText}</p>

                <div className="hero-actions">
                    <button className="primary" onClick={() => model.navigate('reduction')}>
                        {t.startLearning}
                        <Icon name="arrow" />
                    </button>

                    <button className="secondary" onClick={() => model.navigate('changelog')}>
                        {t.viewRelease} v{releaseVersion}?
                    </button>
                </div>
            </div>

            <div className="pillars">
                {pillars.map(([title, text, icon]) => (
                    <article className="panel" key={title}>
                        <Icon name={icon} />

                        <h2>{t[title]}</h2>
                        <p>{t[text]}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

function LearningModes({ t, model }) {
    function openMode(mode) {
        model.prefer('mode', mode);
        model.navigate('reduction');
    }

    return (
        <section className="learning-modes">
            <h2>{t.modesTitle}</h2>

            <div className="learning-mode-grid">
                <article className="panel learning-mode-card">
                    <Icon name="book" />

                    <h3>{t.study}</h3>

                    <p>{t.studyDescription}</p>

                    <button className="secondary" onClick={() => openMode('study')}>
                        {t.study}
                        <Icon name="arrow" />
                    </button>
                </article>

                <article className="panel learning-mode-card">
                    <Icon name="chart" />

                    <h3>{t.explore}</h3>

                    <p>{t.exploreDescription}</p>

                    <button className="secondary" onClick={() => openMode('explore')}>
                        {t.explore}
                        <Icon name="arrow" />
                    </button>
                </article>
            </div>
        </section>
    );
}

function ProjectStory({ t }) {
    return (
        <section className="panel project-story">
            <span className="section-kicker">{t.storyKicker}</span>

            <h2>{t.storyTitle}</h2>

            <div className="story-content">
                {t.storyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>

            <blockquote className="story-quote">{t.storyQuote}</blockquote>

            <div className="story-author">
                <div className="author-avatar">MN</div>

                <div>
                    <strong>Minh Nhat Nguyen (Sunny Nguyen)</strong>
                    <p>{t.creatorRole}</p>
                </div>
            </div>

            <p className="story-instructor">Instructor: Luke Rawlings</p>
        </section>
    );
}

function Settings({ state, model, t, winter }) {
    if (!state.settings) return null;

    return (
        <div className="settings-popover" role="region" aria-label={t.settings}>
            <div className="panel-heading">
                <h2>{t.settings}</h2>
                <button
                    className="text-button settings-close"
                    onClick={() => model.settings(false)}
                    aria-label={t.close}
                >
                    ×
                </button>
            </div>
            <span className="field-label">{t.theme}</span>
            <div className="segmented">
                {['light', 'dark'].map((value) => (
                    <button
                        key={value}
                        aria-pressed={state.theme === value}
                        className={state.theme === value ? 'selected' : ''}
                        onClick={() => model.prefer('theme', value)}
                    >
                        <Icon name={value === 'light' ? 'sun' : 'moon'} />
                        {t[value]}
                    </button>
                ))}
            </div>
            <span className="field-label">{t.language}</span>
            <div className="language-options">
                {[
                    ['en', 'English (US)'],
                    ['vi', 'Tiếng Việt']
                ].map(([value, label]) => (
                    <button
                        key={value}
                        aria-pressed={state.lang === value}
                        className={state.lang === value ? 'selected' : ''}
                        onClick={() => model.prefer('lang', value)}
                    >
                        <Flag lang={value} />
                        {label}
                        {state.lang === value && <Icon name="check" />}
                    </button>
                ))}
            </div>
            {winter && <AudioSettings lang={state.lang} />}
            <p className="muted">{t.preferences}</p>
        </div>
    );
}

export default function App({ state, model }) {
    const winter = useWinter();
    const releaseVersion = Date.now() >= DEADLINE ? CURRENT_VERSION : "0.5";
    const t = translations[state.lang];
    return (
        <div className="studio" data-theme={state.theme} data-mode={state.mode} data-winter={winter} data-page={state.page}>
            <header className="topbar">
                <div className="brand">
                    <span className="brand-mark">
                        <Logo />
                    </span>
                    <div>
                        <strong>{t.brand}</strong>
                        <span>{t.tagline}</span>
                    </div>
                </div>
                <div className="header-actions">
                    <span className="engine-status">
                        <i />
                        {t.exact}
                    </span>
                    <button
                        className="header-button"
                        onClick={() =>
                            model.prefer('theme', state.theme === 'light' ? 'dark' : 'light')
                        }
                        aria-label={t.theme}
                    >
                        <Icon name={state.theme === 'light' ? 'moon' : 'sun'} />
                    </button>
                    <button
                        className="header-button settings-trigger"
                        aria-expanded={state.settings}
                        onClick={() => model.settings(!state.settings)}
                    >
                        <Icon name="settings" />
                        <span>{t.settings}</span>
                    </button>
                </div>
                <Settings winter={winter} state={state} model={model} t={t} />
            </header>
            {winter && <WinterScene lang={state.lang} />}
            <div className="shell">
                <aside className="sidebar">
                    <span className="section-kicker">{t.workspace}</span>
                    <nav>
                        {[
                            ['home', 'home'],
                            ['reduction', 'steps'],
                            ...groups.map((g) => [g[0], g[3]]),
                            ['lessons', 'book'],
                            ['changelog', 'info'],
                            ['about', 'info']
                        ].map(([page, icon]) => (
                            <button
                                key={page}
                                aria-current={state.page === page ? 'page' : undefined}
                                className={state.page === page ? 'nav-active' : ''}
                                onClick={() => model.navigate(page)}
                            >
                                <Icon name={icon} />
                                {(page === 'lessons'
                                    ? state.lang === 'vi'
                                        ? 'Bài học'
                                        : 'Learning library'
                                    : t[page]) ||
                                    groups.find((g) => g[0] === page)?.[
                                        state.lang === 'vi' ? 2 : 1
                                    ]}
                            </button>
                        ))}
                    </nav>
                    <div className="sidebar-bottom">
                        <span className="section-kicker">{t.preview}</span>
                        <span>v{releaseVersion} · Java · React · SVG</span>
                    </div>
                </aside>
                <main className="workspace">
                    <div className="workspace-top">
                        <span className="section-kicker">
                            {state.page === 'reduction' ? t.eyebrow : 'LINEAR ALGEBRA STUDIO'}
                        </span>
                        <div className="mode-switch" aria-label={`${t.study} / ${t.explore}`}>
                            {['study', 'explore'].map((mode) => (
                                <button
                                    key={mode}
                                    aria-pressed={state.mode === mode}
                                    className={state.mode === mode ? 'active' : ''}
                                    onClick={() => model.prefer('mode', mode)}
                                >
                                    {t[mode]}
                                </button>
                            ))}
                        </div>
                    </div>
                    {state.page === 'reduction' ? (
                        <div className="fragment">
                            <div className="page-heading">
                                <h1>{t.title}</h1>
                                <p>{t.intro}</p>
                            </div>
                            <div className="calculator-layout">
                                <MatrixEditor state={state} model={model} t={t} />
                                <Result state={state} t={t} />
                            </div>
                            {state.mode === 'explore' && state.result && !state.stale && (
                                <ExploreLab result={state.result} vi={state.lang === 'vi'} />
                            )}
                            <Steps state={state} model={model} t={t} />
                        </div>
                    ) : state.page === 'lessons' ? (
                        <Lessons lang={state.lang} model={model} />
                    ) : state.page === 'changelog' ? (
                        <Changelog lang={state.lang} releaseVersion={releaseVersion} t={t} />
                    ) : state.page === 'home' ? (
                        <div className="home-page">
                            <Overview t={t} model={model} releaseVersion={releaseVersion} />

                            {!winter && <SecretCountdown lang={state.lang} />}

                            <section className="home-topics">
                                <div className="page-heading">
                                    <h2>{t.topicsTitle}</h2>
                                    <p>{t.topicsIntro}</p>
                                </div>

                                <ConceptMap model={model} lang={state.lang} />

                                <TopicCards model={model} lang={state.lang} />
                            </section>

                            <LearningModes t={t} model={model} />

                            <ProjectStory t={t} />
                        </div>
                    ) : groups.some((g) => g[0] === state.page) ? (
                        <Workspace
                            key={`${state.page}:${state.navigationId || 0}`}
                            initialOperation={state.requestedOperation} model={model} transferSeed={state.transferSeed}
                            page={state.page}
                            lang={state.lang}
                            mode={state.mode}
                            t={t}
                        />
                    ) : (
                        <section className="panel about">
                            <AboutRelease lang={state.lang} releaseVersion={releaseVersion} />
                        </section>
                    )}
                    <footer>
                        <div>
                            {t.brand} · {t.preview} · {t.exact}
                        </div>
                        <div>Created by: Minh Nhat Nguyen (Sunny Nguyen)</div>
                        <div>Instructor: Luke Rawlings</div>
                        {releaseVersion !== '0.5' && <div className="las-release-links">
                            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                            <a href={FORM_URL} target="_blank" rel="noopener noreferrer">{state.lang === 'vi' ? 'Góp ý / Báo lỗi' : 'Feedback / Bug reports'} ↗</a>
                        </div>}
                    </footer>
                </main>
            </div>
            <TransferDialog pending={state.transfer} model={model} lang={state.lang} />
            <BackToTop lang={state.lang} />
        </div>
    );
}

