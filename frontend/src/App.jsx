import React from 'react';
import { MathMatrix, MathLine, ReductionVisual, Lessons } from './Learning.jsx';
import { translations } from './i18n.js';
import { format, valid } from './api.js';
import Workspace, { TopicCards } from './Workspace.jsx';
import { groups } from './catalog.js';
import ExploreLab from './visualization/ExploreLab.jsx';

function Icon({ name }) {
  const paths = {
    grid: 'M4 4h16v16H4z M4 12h16 M12 4v16', home: 'M3 10l9-7 9 7v11H3z M9 21v-8h6v8',
    steps: 'M4 6h2 M4 12h2 M4 18h2 M9 6h11 M9 12h11 M9 18h11', info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 11v6 M12 7h.01',
    settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
    arrow: 'M5 12h14 M13 6l6 6-6 6', moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
    check: 'M5 12l5 5 9-10', book: 'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14', chart: 'M3 3v18h18 M5 16l5-5 4 3 6-8'
  };
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.grid}/></svg>;
}

function Flag({ lang }) {
  return lang === 'vi' ? <svg className="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#da251d"/><path d="M15 3.8l1.45 4.1h4.3l-3.5 2.6 1.3 4.2-3.55-2.55-3.55 2.55 1.3-4.2-3.5-2.6h4.3z" fill="#ffff00"/></svg>
    : <svg className="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/>{Array.from({length:7},(_,i)=><rect key={i} x="0" y={i*20/13*2} width="30" height={20/13} fill="#b22234"/>)}<rect width="13" height={20*7/13} fill="#3c3b6e"/>{Array.from({length:50},(_,i)=><circle key={i} cx={1.2+(i%6)*2.1} cy={1+Math.floor(i/6)*1.13} r=".35" fill="white"/>)}</svg>;
}

function MatrixDisplay({matrix,step}) { return <MathMatrix rows={matrix} step={step}/>; }

function Dimension({ label, axis, size, model }) {
  return <div className="dimension"><span>{label}</span><div className="counter"><button aria-label={`${label} −`} disabled={size===1} onClick={()=>model.resize(axis,-1)}>−</button><strong>{size}</strong><button aria-label={`${label} +`} disabled={size===8} onClick={()=>model.resize(axis,1)}>+</button></div></div>;
}

function MatrixEditor({ state, model, t }) {
  const m = state.matrix;
  const invalid = m.some(row => row.some(v => !valid(v)));
  return <section className="panel editor"><div className="panel-heading"><div><span className="section-kicker">01 / {t.input}</span><h2>{t.input}</h2></div><span className="dimension-label">{m.length} × {m[0].length}</span></div>
    <p className="muted">{t.inputHint}</p>
    <div className="dimension-controls"><Dimension label={t.rows} axis="rows" size={m.length} model={model}/><Dimension label={t.columns} axis="columns" size={m[0].length} model={model}/></div>
    <div className="matrix-scroll"><div className="editor-grid" style={{gridTemplateColumns:`repeat(${m[0].length}, minmax(64px, 1fr))`}}>{m.flatMap((row,i)=>row.map((v,j)=><input key={`${i}-${j}`} aria-label={`A ${i+1},${j+1}`} aria-invalid={!valid(v)} title={!valid(v)?t.invalid:undefined} maxLength="25" value={v} onChange={e=>model.cell(i,j,e.target.value)}/>))}</div></div>
    {invalid && <p className="error" role="alert">{t.invalid}</p>}
    <div className="editor-tools"><button className="secondary" onClick={()=>model.example()}><Icon name="book"/>{t.example}</button><button className="secondary" onClick={()=>model.reset()}>{t.reset}</button></div>
    <label className="field-label" htmlFor="operation">{t.operation}</label><select id="operation" value={state.operation} onChange={e=>model.operation(e.target.value)}><option value="rref">{t.rref}</option><option value="ref">{t.ref}</option></select>
    <button className="primary calculate" disabled={state.busy||invalid} onClick={()=>model.run()}>{state.busy?t.calculating:`${t.calculate} ${state.operation.toUpperCase()}`}<Icon name="arrow"/></button>
    {state.error && <p className="error" role="alert">{t[state.error]}</p>}
  </section>;
}

function Result({ state, t }) {
  const r = state.result;
  function copy(event) {
    const button = event.currentTarget;
    const text = r.result.map(row=>row.map(format).join(' ')).join('\n');
    if (!navigator.clipboard) { button.textContent=t.copyFailed; return; }
    navigator.clipboard.writeText(text).then(()=>{button.textContent=t.copied;}).catch(()=>{button.textContent=t.copyFailed;});
  }
  return <section className="panel result"><div className="panel-heading"><div><span className="section-kicker">02 / {t.result}</span><h2>{t.result}</h2></div>{r && <button className="text-button" onClick={copy}>{t.copy}</button>}</div>
    {r ? <div className="fragment">{state.stale && <p className="notice" role="status">{t.stale}</p>}<div className="result-matrix"><MatrixDisplay matrix={r.result}/></div><div className="metrics"><div><span>{t.rank}</span><strong>{r.rank}</strong></div><div><span>{t.nullity}</span><strong>{r.nullity}</strong></div></div><div className="pivots"><span>{t.pivots}</span><strong>{r.pivotColumns.length?r.pivotColumns.map(x=>x+1).join(', '):t.none}</strong></div><div className="result-note"><Icon name="check"/><span>{r.operation==='ref'?t.refFinal:t.rrefFinal}</span></div><ReductionVisual result={r} vi={state.lang==='vi'}/></div> : <p className="empty">{t.waiting}</p>}
  </section>;
}

function operationLabel(step, t) {
  const row = n => `R${n+1}`;
  if (step.operation === 'INITIAL') return [t.initial,t.initialWhy];
  if (step.operation === 'SWAP') return [`${row(step.targetRow)} ↔ ${row(step.sourceRow)}`,t.swapWhy];
  if (step.operation === 'SCALE') return [`${row(step.targetRow)} ← (${format(step.factor)}) ${row(step.targetRow)}`,t.scaleWhy];
  return [`${row(step.targetRow)} ← ${row(step.targetRow)} + (${format(step.factor)}) ${row(step.sourceRow)}`,t.replaceWhy];
}

function MatrixMap({ step, t }) {
  const m=step.matrixAfter, width=60, height=52;
  const pivotRow = step.operation==='REPLACE'?step.sourceRow:step.targetRow;
  return <div className="matrix-map"><div className="map-title"><Icon name="chart"/>{t.visual}</div><svg role="img" aria-label={t.visual} viewBox={`0 0 ${m[0].length*width+20} ${m.length*height+20}`} style={{maxWidth:Math.min(560,m[0].length*width+20)}}>
    {m.flatMap((row,i)=>row.map((v,j)=>{const pivot=i===pivotRow&&j===step.pivotColumn;const changed=i===step.targetRow||(step.operation==='SWAP'&&i===step.sourceRow);const text=format(v);return <g key={`${i}-${j}`}><rect x={10+j*width} y={10+i*height} width={width-5} height={height-5} rx="5" className={pivot?'map-pivot':changed?'map-changed':'map-cell'}/><text x={10+j*width+(width-5)/2} y={10+i*height+28} textAnchor="middle" className="map-value" fontSize={text.length>9?8:15}>{text.length>14?text.slice(0,11)+'…':text}<title>{text}</title></text></g>}))}
    </svg><p className="muted">{t.visualHint}</p></div>;
}

function Steps({ state, model, t }) {
  if (!state.result) return null;
  const vi=state.lang==='vi', steps=state.result.steps;
  return <section id="worked-solution" className="panel worked-paper"><span className="section-kicker">03 / {t.explain}</span><h2>{t.steps}</h2><p>{t.lessonText}</p>{steps.map((step,i)=>{const [label,why]=operationLabel(step,t);return <article className="paper-step" key={i}><span className="step-number">{i+1}</span><div><h3>{i===0?t.initial:`${t.step} ${i}`}</h3><div className="operation-label"><MathLine value={label}/></div><p>{why}</p><MathMatrix rows={step.matrixAfter} step={step}/>{state.mode==='explore'&&<MatrixMap step={step} t={t}/>}</div></article>})}<div className="result-note"><Icon name="check"/>{state.result.operation==='ref'?t.refFinal:t.rrefFinal}</div></section>;
}

function Overview({ t, model }) {
  return <section className="overview"><div className="hero"><span className="section-kicker">LINEAR ALGEBRA STUDIO</span><h1>{t.hero}</h1><p>{t.heroText}</p><button className="primary" onClick={()=>model.navigate('reduction')}>{t.openLab}<Icon name="arrow"/></button></div><div className="pillars">{[['compute','computeText','grid'],['explain','explainText','book'],['visualize','visualizeText','chart']].map(([title,text,icon])=><article className="panel" key={title}><Icon name={icon}/><h2>{t[title]}</h2><p>{t[text]}</p></article>)}</div><section className="panel"><span className="section-kicker">{t.available}</span><h2>{t.reduction}</h2><p>{t.intro}</p><button className="secondary" onClick={()=>model.navigate('reduction')}>{t.openLab}</button></section><section className="panel"><h2>{t.roadmap}</h2><p>{t.roadmapText}</p></section></section>;
}

function Settings({ state, model, t }) {
  if (!state.settings) return null;
  return <div className="settings-popover" role="region" aria-label={t.settings}><div className="panel-heading"><h2>{t.settings}</h2><button className="text-button" onClick={()=>model.settings(false)} aria-label={t.close}>×</button></div><span className="field-label">{t.theme}</span><div className="segmented">{['light','dark'].map(value=><button key={value} aria-pressed={state.theme===value} className={state.theme===value?'selected':''} onClick={()=>model.prefer('theme',value)}><Icon name={value==='light'?'sun':'moon'}/>{t[value]}</button>)}</div><span className="field-label">{t.language}</span><div className="language-options">{[['en','English (US)'],['vi','Tiếng Việt']].map(([value,label])=><button key={value} aria-pressed={state.lang===value} className={state.lang===value?'selected':''} onClick={()=>model.prefer('lang',value)}><Flag lang={value}/>{label}{state.lang===value&&<Icon name="check"/>}</button>)}</div><p className="muted">{t.preferences}</p></div>;
}

export default function App({ state, model }) {
  const t=translations[state.lang];
  return <div className="studio" data-theme={state.theme} data-mode={state.mode}>
    <header className="topbar"><div className="brand"><span className="brand-mark"><Icon name="grid"/></span><div><strong>{t.brand}</strong><span>{t.tagline}</span></div></div><div className="header-actions"><span className="engine-status"><i/>{t.exact}</span><button className="header-button" onClick={()=>model.prefer('theme',state.theme==='light'?'dark':'light')} aria-label={t.theme}><Icon name={state.theme==='light'?'moon':'sun'}/></button><button className="header-button settings-trigger" aria-expanded={state.settings} onClick={()=>model.settings(!state.settings)}><Icon name="settings"/><span>{t.settings}</span></button></div><Settings state={state} model={model} t={t}/></header>
    <div className="shell"><aside className="sidebar"><span className="section-kicker">{t.workspace}</span><nav>{[['home','home'],['reduction','steps'],...groups.map(g=>[g[0],g[3]]),['lessons','book'],['about','info']].map(([page,icon])=><button key={page} aria-current={state.page===page?'page':undefined} className={state.page===page?'nav-active':''} onClick={()=>model.navigate(page)}><Icon name={icon}/>{(page==='lessons'?(state.lang==='vi'?'Bài học':'Learning library'):t[page]) || groups.find(g=>g[0]===page)?.[state.lang==='vi'?2:1]}</button>)}</nav><div className="sidebar-bottom"><span className="section-kicker">{t.preview}</span><span>Java · React · SVG</span></div></aside>
    <main className="workspace"><div className="workspace-top"><span className="section-kicker">{state.page==='reduction'?t.eyebrow:'LINEAR ALGEBRA STUDIO'}</span><div className="mode-switch" aria-label={`${t.study} / ${t.explore}`}>{['study','explore'].map(mode=><button key={mode} aria-pressed={state.mode===mode} className={state.mode===mode?'active':''} onClick={()=>model.prefer('mode',mode)}>{t[mode]}</button>)}</div></div>
    {state.page==='reduction'?<div className="fragment"><div className="page-heading"><h1>{t.title}</h1><p>{t.intro}</p></div><div className="calculator-layout"><MatrixEditor state={state} model={model} t={t}/><Result state={state} t={t}/></div>{state.mode==='explore'&&state.result&&!state.stale&&<ExploreLab result={state.result} vi={state.lang==='vi'}/>}<Steps state={state} model={model} t={t}/></div>:state.page==='lessons'?<Lessons lang={state.lang} model={model}/>:state.page==='home'?<div><Overview t={t} model={model}/><TopicCards model={model} lang={state.lang}/></div>:groups.some(g=>g[0]===state.page)?<Workspace key={`${state.page}:${state.requestedOperation||''}`} initialOperation={state.requestedOperation} page={state.page} lang={state.lang} mode={state.mode} t={t}/>:<section className="panel about"><h1>{t.about}</h1><p>{t.aboutText}</p><p>Created by: Minh Nhat Nguyen<br/>Instructor: Luke Rawlings</p><h2>{t.roadmap}</h2><p>{t.roadmapText}</p></section>}
    <footer><div>{t.brand} · {t.preview} · {t.exact}</div><div>Created by: Minh Nhat Nguyen</div><div>Instructor: Luke Rawlings</div></footer></main></div>
  </div>;
}
