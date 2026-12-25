import React from 'react';
import { MathLine } from './Learning.jsx';
import { VectorText } from './components/VectorSymbol.jsx';
import { operationReason } from './catalog.js';

function EntryTrace({state,vi,select}) {
    const position = state.entry;
    const {matrix:a, second:b, id} = state;
    if (!b || !['add','subtract','multiply'].includes(id)) return null;
    const rows = a.length;
    const cols = b[0].length;
    const i = Math.min(position[0],rows-1), j = Math.min(position[1],cols-1);
    const term = value => /^[-+]/.test(value.trim()) ? '('+ value +')' : value;
    const product = id==='multiply';
    const expression = product
        ? a[i].map((v,k)=>term(v)+' × '+term(b[k][j])).join(' + ')
        : term(a[i][j])+(id==='add'?' + ':' − ')+term(b[i][j]);
    return <div className="entry-trace">
        <p>{vi ? 'Chọn một ô của C để xem cách tính.' : 'Pick an entry of C to see how it is formed.'}</p>
        <div className="trace-scroll">
            <div className="trace-cells" style={{gridTemplateColumns:'repeat('+cols+', minmax(48px,1fr))'}}>
                {Array.from({length:rows*cols},(_,index)=>{
                    const row = Math.floor(index/cols), col = index%cols;
                    return <button key={index} type="button" aria-pressed={row===i && col===j}
                        aria-label={vi ? 'Hàng '+(row+1)+', cột '+(col+1) : 'Row '+(row+1)+', column '+(col+1)}
                        onClick={()=>select([row,col])}>C<sub>{row+1},{col+1}</sub></button>;
                })}
            </div>
        </div>
        <div className="trace-expression" aria-live="polite">
            <p>{product
                ? (vi ? 'Hàng '+(i+1)+' của A và cột '+(j+1)+' của B' : 'Row '+(i+1)+' of A and column '+(j+1)+' of B')
                : <>A<sub>{i+1},{j+1}</sub> {id==='add'?'+':'−'} B<sub>{i+1},{j+1}</sub></>}</p>
            C<sub>{i+1},{j+1}</sub> = <MathLine value={expression} />
        </div>
    </div>;
}

export default function EntryGuide({op,state,lang,ready,select}) {
    return <div className="entry-guide">
        <div className="formula"><MathLine value={op.formula} /></div>
        <p><VectorText value={operationReason(op,lang)} /></p>
        {ready && <EntryTrace select={select} key={op.id} state={state} vi={lang==='vi'} />}
    </div>;
}
