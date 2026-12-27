import React, { useEffect, useRef, useState } from 'react';
import { operations, operationTitle } from './catalog.js';
import { operationGroups } from './Workspace.jsx';
import { VectorText } from './components/VectorSymbol.jsx';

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
              'Không gian vectơ',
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
const decks = [
    [
        'matrices',
        'multiply',
        'Why there is 19 here?',
        'Tại sao lại có số 19 ở đây?',
        'Multiply the first row by the first column.',
        'Lấy hàng đầu của A nhân với cột đầu của B.',
        '1 × 5 + 2 × 7 = 19',
        'Multiply matrices',
        'Nhân ma trận'
    ],
    [
        'reduction',
        null,
        'How can this mess be sorted out?',
        'Làm sao để giải đống lộn xộn này?',
        'Subtract twice the first row from the second.',
        'Lấy hàng thứ hai trừ hai lần hàng đầu.',
        '−2R₁ + R₂ → R₂',
        'Reduce a matrix',
        'Khử hàng ma trận'
    ],
    [
        'systems',
        'solve',
        'Where do the lines meet?',
        'Hai đường này gặp nhau ở đâu?',
        'At (2, 1), both equations hold.',
        'Thay (2, 1) vào cả hai phương trình để kiểm tra.',
        'x + y = 3   ·   x − y = 1',
        'Solve a system',
        'Giải hệ PT'
    ],
    [
        'spaces',
        'rank',
        'How many directions?',
        'Có mấy hướng độc lập?',
        'The second column doubles the first. Only one direction remains.',
        'Cột sau gấp đôi cột đầu. Vậy chỉ có một hướng độc lập.',
        'rank(A) = 1',
        'Find the rank',
        'Tìm hạng'
    ],
    [
        'transforms',
        'transform',
        'A quarter turn',
        'Xoay một góc vuông',
        'Watch what happens to the horizontal axis.',
        'Thử xem trục ngang sẽ quay về hướng nào.',
        '(2, 0) → (0, 2)',
        'Try a rotation',
        'Thử phép quay'
    ],
    [
        'eigen',
        'eigen',
        'Which direction stays put?',
        'Hướng nào được giữ nguyên?',
        'A stretch can change length while preserving direction.',
        'Kéo dài vectơ theo hướng cũ thì tọa độ thay đổi ra sao?',
        'A@v(v) = 2@v(v)',
        'Find eigenvectors',
        'Tìm vectơ riêng'
    ],
    [
        'abstract',
        'polynomial',
        'How polynomial equations are applied in Linear Algebra?',
        'Làm sao phương trình đa thức được sử dụng trong đại số tuyến tính vậy?',
        'Read the coefficients in the basis 1, x, x².',
        'Đọc hệ số theo thứ tự của cơ sở 1, x, x².',
        '2 + 3x − x² ↔ (2, 3, −1)',
        'Explore polynomials',
        'Thử với đa thức'
    ],
    [
        'vectors',
        'dot',
        'How do we know this is a right angle?',
        'Làm sao để biết góc này vuông?',
        'A zero dot product gives the answer for two nonzero vectors.',
        'Hai vectơ khác không vuông góc khi tích vô hướng bằng 0.',
        '(3, 1) · (−1, 3) = 0',
        'Check a dot product',
        'Tính tích vô hướng'
    ],
    [
        'matrices',
        'determinant',
        'How to calculate the area of this shape?',
        'Làm sao để tính diện tích nhỉ?',
        'Stretch a unit square by 3 horizontally and 2 vertically.',
        'Kéo hình vuông đơn vị theo chiều ngang 3 lần và chiều dọc 2 lần.',
        '|det(A)| = 6',
        'Calculate a determinant',
        'Tính định thức'
    ]
];
const diagrams = [
    'M44 45H188V92H44Z M221 45H276V153H221Z',
    'M40 38H276V68H40ZM109 82H276V112H109ZM190 126H276V156H190Z',
    'M45 150L275 35 M45 35L275 150',
    'M62 144L162 92 154 105M162 92L145 92M62 144L262 40 252 54M262 40L244 40',
    'M90 140H238L225 132M238 140L225 148M90 140V26L82 38M90 26L98 38M198 140Q198 32 90 32',
    'M45 150L255 40 238 40M255 40L246 56M45 150L150 95 144 110M150 95L133 95',
    'M36 144Q156 -80 284 147',
    'M46 30L130 150L277 47M117 131L135 119L148 137',
    'M60 38H260V162H60ZM127 38V162M194 38V162M60 100H260'
];
export function Carousel({ vi, model, children }) {
    const [i, set] = useState(0),
        [paused, pause] = useState(() => matchMedia('(prefers-reduced-motion:reduce)').matches),
        [hold, hover] = useState(false);
    useEffect(() => {
        if (paused || hold) return;
        const id = setInterval(() => {
            if (!document.hidden) set((n) => (n + 1) % 10);
        }, 5000);
        return () => clearInterval(id);
    }, [paused, hold, i]);
    const d = decks[i - 1];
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
                <button aria-label={vi ? 'Trước' : 'Previous'} onClick={() => set((i + 9) % 10)}>
                    ‹
                </button>
                {Array.from({ length: 10 }, (_, n) => (
                    <button
                        key={n}
                        aria-current={n === i ? 'true' : undefined}
                        aria-label={String(n + 1)}
                        onClick={() => set(n)}
                    >
                        <i />
                    </button>
                ))}
                <button aria-label={vi ? 'Sau' : 'Next'} onClick={() => set((i + 1) % 10)}>
                    ›
                </button>
                <button aria-label={paused ? 'Play' : 'Pause'} onClick={() => pause(!paused)}>
                    {paused ? '▶' : '❚❚'}
                </button>
            </div>
            {!i ? (
                children
            ) : (
                <section key={i} className="las-start">
                    <div>
                        <h1>{d[vi ? 3 : 2]}</h1>
                        <p>{d[vi ? 5 : 4]}</p>
                        <div className="las-equation">
                            <VectorText value={d[6]} />
                        </div>
                        <button className="primary" onClick={() => model.navigate(d[0], d[1])}>
                            {d[vi ? 8 : 7]} →
                        </button>
                    </div>
                    <svg viewBox="0 0 320 190" className="sketchbook" aria-hidden="true">
                        {Array.from({ length: 15 }, (_, j) => (
                            <path
                                key={j}
                                d={'M' + (20 + j * 20) + ' 15v160 M20 ' + (15 + j * 20) + 'h280'}
                                stroke="var(--border)"
                                opacity=".45"
                                fill="none"
                            />
                        ))}
                        <path
                            d={diagrams[i - 1]}
                            fill="var(--soft-blue)"
                            stroke="var(--teal)"
                            strokeWidth="2.4"
                            strokeLinejoin="round"
                        />
                    </svg>
                </section>
            )}
        </div>
    );
}
