import {operations} from './catalog.js';
import {transferChoices} from './matrixTransfer.js';
import { DEADLINE } from './components/winterTime.js';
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
    let reader, pending;
    const set = (update) => {
        state = { ...state, ...update };
        listeners.forEach((listener) => listener(state));
    };
    const edit = (matrix) => {
        generation++;
        set({ matrix, stale: !!state.result, busy: false, error: '' });
    };
    function ask(source,target,apply){
        if(state.transfer)return;
        if(!source || Date.now()<DEADLINE){apply(null);return}
        const choices=transferChoices(source,target,state.lang==='vi');
        pending=choice=>apply(choice);
        set({transfer:{choices, target:target.id}});
    }
    return {
        registerWorkspace(fn){
            reader=fn;
            return ()=>{if(reader===fn)reader=null};
        },
        requestTransfer(source,target,apply){ask(source,target,apply)},
        finishTransfer(id){
            const choice=state.transfer?.choices.find(c=>c.id===id);
            const fn=pending;
            pending=null;
            set({transfer:null});
            if(choice&&fn)fn(choice);
        },
        get: () => state,
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        navigate(page, requestedOperation = null) {
            if(page===state.page && (requestedOperation===state.requestedOperation||!requestedOperation))return;
            if(state.transfer)return;
            const target=page==='reduction'?{id:'reduction',matrix:example(),second:null}:operations.find(op=>op.group===page&&op.id===requestedOperation)||operations.find(op=>op.group===page);
            const source=state.page==='reduction'?{id:'reduction',matrix:state.matrix}:reader?.();
            const proceed=choice=>{
                generation++;
                const update={ page, requestedOperation, transferSeed:choice, busy:false, navigationId:(state.navigationId||0)+1 };
                if(page==='reduction')Object.assign(update,{matrix:choice?.matrix||state.matrix,result:null,step:0,busy:false,stale:false,error:''});
                set(update);
            };
            if(source&&target)ask(source,target,proceed);
            else proceed(null);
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

