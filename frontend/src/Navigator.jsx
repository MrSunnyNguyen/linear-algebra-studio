import React, { useEffect, useRef, useState } from 'react';
import { operations, operationTitle } from './catalog.js';
import { operationGroups } from './Workspace.jsx';
import { VectorText } from './components/VectorSymbol.jsx';
import OverviewDiagram from './OverviewDiagram.jsx';
import { overviewExamples } from './overviewExamples.js';

const emblems = {
    home: ['#53b89c', 'M4 16L16 5L28 16 24 16V27H18V19H14V27H8V16Z'],
    reduction: ['#e89d59', 'M5 6H27V10H5ZM11 14H27V18H11ZM18 22H27V26H18Z'],
    matrices: ['#709be6', 'M5 5H14V14H5ZM18 5H27V14H18ZM5 18H14V27H5ZM18 18H27V27H18Z'],
    vectors: ['#38bdac', 'M4 25L19 10 14 6 27 5 26 18 22 13 8 27ZM5 18L6 7 14 12Z'],
    systems: ['#dc876e', 'M4 8L6 5 28 24 26 27ZM4 22L26 5 28 8 6 25Z'],
    spaces: ['#8895df', 'M4 11L16 4 28 11 16 18ZM4 14L14 20V28L4 22ZM18 20L28 14V22L18 28Z'],
    transforms: ['#c589be', 'M3 24L11 7 29 7 21 24ZM10 20H18L22 11H14Z'],
    eigen: ['#dfac46', 'M16 2L20 12 30 16 20 20 16 30 12 20 2 16 12 12Z'],
    abstract: [
        '#609fcc',
        'M3 15Q3 2 16 13Q29 2 29 15Q29 29 16 19Q3 29 3 15ZM7 15Q7 21 13 16Q7 10 7 15ZM19 16Q25 21 25 15Q25 10 19 16Z'
    ],
    lessons: ['#60ac89', 'M3 6Q10 5 15 9V27Q10 23 3 24ZM17 9Q22 5 29 6V24Q21 23 17 27Z'],
    changelog: [
        '#d67b76',
        'M4 5H28V26H4ZM8 9V16H15V9ZM18 9V11H25V9ZM18 14V16H25V14ZM8 20V22H25V20Z'
    ],
    about: ['#779cc7', 'M16 3A13 13 0 1 1 15.9 3ZM14 8V12H18V8ZM14 15V24H18V15Z']
};
export function Emblem({ page }) {
    const [color, path] = emblems[page];
    return (
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill={color} opacity=".15" />
            <path fill={color} fillRule="evenodd" d={path} />
        </svg>
    );
}
export function Directory({ pages, model, state }) {
    const [open, set] = useState(''),
        ref = useRef(),
        vi = state.lang === 'vi';
    const names = vi
        ? [
              'Khử hàng ma trận',
              'Ma trận',
              'Vector',
              'Hệ phương trình',
              'Không gian vector',
              'Biến đổi',
              'Trị riêng & vector riêng',
              'Trừu tượng',
              'Thư viện học tập'
          ]
        : [
              'Row reduction',
              'Matrices',
              'Vectors',
              'Systems',
              'Vector spaces',
              'Transforms',
              'Eigenanalysis',
              'Abstract spaces',
              'Library'
          ];
    useEffect(() => {
        const outside = (e) => {
            if (!ref.current?.contains(e.target)) set('');
        };
        document.addEventListener('pointerdown', outside);
        return () => document.removeEventListener('pointerdown', outside);
    }, []);
    function go(key, op) {
        set('');
        if (key === 'reduction' && op && key === state.page) {
            model.operation(op);
            return;
        }
        if (key === state.page && op) {
            const sel = document.querySelector('.las-picker select');
            if (sel && sel.value !== op) {
                sel.value = op;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        } else model.navigate(key, op);
    }
    return (
        <nav
            ref={ref}
            className="directory"
            aria-label={vi ? 'Chuyên mục' : 'Topics'}
            onMouseLeave={() => set('')}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) set('');
            }}
            onKeyDown={(e) => {
                if (e.key === 'Escape') {
                    ref.current.querySelector('[aria-expanded=true]')?.focus();
                    set('');
                }
            }}
        >
            {pages.slice(1, 10).map(([key, label], i) => {
                const ops =
                    key === 'reduction'
                        ? [{ id: 'rref' }, { id: 'ref' }]
                        : operations.filter((o) => o.group === key);
                const sets = operationGroups[key]
                    ? [...operationGroups[key]]
                    : [[label, label, ops.map((o) => o.id)]];
                const extra = ops.filter((o) => !sets.some(([, , ids]) => ids.includes(o.id)));
                if (extra.length) sets.push(['Other', 'Khác', extra.map((o) => o.id)]);
                return (
                    <div
                        key={key}
                        onMouseEnter={() => set(ops.length ? key : '')}
                        className={open === key ? 'is-open' : ''}
                    >
                        <button
                            aria-current={state.page === key ? 'page' : undefined}
                            aria-expanded={ops.length ? open === key : undefined}
                            onClick={(e) =>
                                ops.length && (!e.detail || matchMedia('(hover:none)').matches)
                                    ? set(open === key ? '' : key)
                                    : go(key)
                            }
                        >
                            {names[i]}
                            {ops.length > 0 && ' ▾'}
                        </button>
                        {open === key && (
                            <div className="flyout">
                                {sets.map(([en, vn, ids]) => (
                                    <section key={en}>
                                        <strong>
                                            <Emblem page={key} />
                                            {vi ? vn : en}
                                        </strong>
                                        {ops
                                            .filter((o) => ids.includes(o.id))
                                            .map((o) => (
                                                <button key={o.id} onClick={() => go(key, o.id)}>
                                                    <VectorText
                                                        value={
                                                            key === 'reduction'
                                                                ? o.id.toUpperCase()
                                                                : operationTitle(o, state.lang)
                                                        }
                                                    />
                                                </button>
                                            ))}
                                    </section>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </nav>
    );
}
export function Carousel({ vi, model, children }) {
    const [i, set] = useState(0),
        [paused, pause] = useState(() => matchMedia('(prefers-reduced-motion:reduce)').matches),
        [hold, hover] = useState(false);
    const count = overviewExamples.length + 1;
    useEffect(() => {
        if (paused || hold) return;
        const id = setInterval(() => {
            if (!document.hidden) set((n) => (n + 1) % count);
        }, 10000);
        return () => clearInterval(id);
    }, [paused, hold, i, count]);
    const d = overviewExamples[i - 1];
    const copy = d?.[vi ? 'vi' : 'en'];
    return (
        <div
            className="deck"
            onMouseEnter={() => hover(true)}
            onMouseLeave={() => hover(false)}
            onFocus={(e) => {
                if (e.target.closest('.las-start')) pause(true);
            }}
        >
            <div className="pager">
                <button
                    aria-label={vi ? 'Trước' : 'Previous'}
                    onClick={() => set((i + count - 1) % count)}
                >
                    ‹
                </button>
                {Array.from({ length: count }, (_, n) => (
                    <button
                        key={n}
                        aria-current={n === i ? 'true' : undefined}
                        aria-label={String(n + 1)}
                        onClick={() => set(n)}
                    >
                        <i />
                    </button>
                ))}
                <button aria-label={vi ? 'Sau' : 'Next'} onClick={() => set((i + 1) % count)}>
                    ›
                </button>
                <button
                    aria-label={paused ? (vi ? 'Phát' : 'Play') : vi ? 'Tạm dừng' : 'Pause'}
                    onClick={() => pause(!paused)}
                >
                    {paused ? '▶' : '❚❚'}
                </button>
            </div>
            {!i ? (
                children
            ) : (
                <section key={i} className="las-start">
                    <div>
                        <h1>{copy[0]}</h1>
                        <p>{copy[1]}</p>
                        <div className="las-equation overview-math">
                            {d.id === 'regression' ? (
                                <>
                                    <span>min </span>
                                    <span className="overview-sigma">
                                        ∑<sub>i</sub>
                                    </span>
                                    {' ('}
                                    <i>y</i>
                                    <sub>i</sub>
                                    {' − ('}
                                    <i>mx</i>
                                    <sub>i</sub>
                                    {' + '}
                                    <i>b</i>
                                    {'))'}
                                    <sup>2</sup>
                                </>
                            ) : (
                                <VectorText value={d.formula} />
                            )}
                        </div>

                        {d.note && (
                            <p className="overview-formula-note">{vi ? d.note.vi : d.note.en}</p>
                        )}

                        <button
                            className="primary"
                            onClick={() => model.navigate(d.page, d.operation, d.seed)}
                        >
                            {copy[2]} →
                        </button>
                    </div>
                    <OverviewDiagram id={d.id} vi={vi} />
                </section>
            )}
        </div>
    );
}
