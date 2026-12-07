import { calculate, valid } from './api.js';

const example = () => [
    ['1', '2', '3'],
    ['2', '4', '6'],
    ['1', '1', '2']
];
function preference(key, values, fallback) {
    try {
        const value = localStorage.getItem(`las.${key}`);
        return values.includes(value) ? value : fallback;
    } catch {
        return fallback;
    }
}

export function createModel() {
    let state = {
        matrix: example(),
        operation: 'rref',
        result: null,
        step: 0,
        busy: false,
        error: '',
        stale: false,
        theme: preference('theme', ['light', 'dark'], 'light'),
        lang: preference('lang', ['en', 'vi'], 'en'),
        mode: preference('mode', ['study', 'explore'], 'study'),
        page: 'home',
        requestedOperation: null,
        settings: false
    };
    const listeners = new Set();
    let generation = 0;
    const set = (update) => {
        state = { ...state, ...update };
        listeners.forEach((listener) => listener(state));
    };
    const edit = (matrix) => {
        generation++;
        set({ matrix, stale: !!state.result, busy: false, error: '' });
    };
    return {
        get: () => state,
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        navigate(page, requestedOperation = null) {
            set({ page, requestedOperation });
        },
        settings(open) {
            set({ settings: open });
        },
        prefer(key, value) {
            try {
                localStorage.setItem(`las.${key}`, value);
            } catch {
                /* Preferences are optional. */
            }
            set({ [key]: value });
            document.documentElement.lang = key === 'lang' ? value : state.lang;
        },
        cell(i, j, value) {
            edit(
                state.matrix.map((r, ri) =>
                    ri === i ? r.map((v, ci) => (ci === j ? value : v)) : r
                )
            );
        },
        resize(axis, delta) {
            const m = state.matrix;
            const size = axis === 'rows' ? m.length : m[0].length;
            if (size + delta < 1 || size + delta > 8) return;
            edit(
                axis === 'rows'
                    ? delta > 0
                        ? [...m, Array(m[0].length).fill('0')]
                        : m.slice(0, -1)
                    : m.map((row) => (delta > 0 ? [...row, '0'] : row.slice(0, -1)))
            );
        },
        example() {
            edit(example());
        },
        reset() {
            edit(state.matrix.map((row) => row.map(() => '0')));
        },
        operation(value) {
            generation++;
            set({ operation: value, busy: false, stale: !!state.result, error: '' });
        },
        step(index) {
            if (state.result)
                set({ step: Math.max(0, Math.min(index, state.result.steps.length - 1)) });
        },
        async run() {
            if (state.matrix.some((row) => row.some((value) => !valid(value)))) {
                set({ error: 'invalidCells' });
                return;
            }
            const token = ++generation;
            set({ busy: true, error: '' });
            try {
                const result = await calculate(state.matrix, state.operation);
                if (token === generation) set({ result, step: 0, stale: false, busy: false });
            } catch {
                if (token === generation) set({ error: 'network', busy: false });
            }
        }
    };
}
