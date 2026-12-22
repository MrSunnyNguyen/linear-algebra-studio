import React,{useEffect,useRef,useState} from 'react';
import {getMusic} from './winter.js';

export function AudioSettings({lang}){
    const vi=lang==='vi';
    const [revision,refresh]=useState(0);
    const audio=getMusic();
    useEffect(()=>{
        const timer=setInterval(()=>refresh(n=>n+1),400);
        return ()=>clearInterval(timer);
    },[]);
    if(!audio)return null;
    return <div className="las-audio">
        <span className="field-label">{vi?'Âm thanh':'Audio'}</span>
        <div className="segmented"><button type="button" onClick={()=>{audio.toggle();refresh(n=>n+1)}}>{audio.playing?(vi?'Tạm dừng':'Pause'):(vi?'Bật nhạc':'Play')}</button></div>
        <label>{vi?'Bản nhạc':'Track'}<select value={audio.song} onChange={e=>{audio.change(e.target.value);refresh(n=>n+1)}}>{audio.titles.map((name,i)=><option key={i} value={i}>{name}</option>)}</select></label>
        {['music','effects'].map(key=><label key={key}>{key==='music'?(vi?'Nhạc nền':'Background music'):(vi?'Hiệu ứng':'Sound effects')}<output>{audio[key]}%</output><input type="range" min="0" max="100" value={audio[key]} onChange={e=>{audio.volume(key,e.target.value);refresh(n=>n+1)}} /></label>)}
    </div>
}
export function TransferDialog({pending,model,lang}){
    const ref=useRef(null),vi=lang==='vi';
    useEffect(()=>{
        if(pending&&!ref.current.open)ref.current.showModal();
        if(!pending&&ref.current.open)ref.current.close();
    },[pending]);
    return <dialog className="las-transfer" ref={ref} onCancel={e=>{e.preventDefault();model.finishTransfer(null)}}>
        <h2>{vi?'Giữ dữ liệu đã nhập?':'Keep your entries?'}</h2>
        <p>{vi?'Chọn vị trí ma trận ở phép tính mới. Ô còn lại dùng dữ liệu mẫu. Kích thước được kiểm tra khi tính.':'Choose which matrices to carry into the next operation. Other fields use defaults. Dimensions are checked before calculation.'}</p>
        <div className="las-transfer-actions">{pending?.choices.map(c=><button key={c.id} className={c.id==='default'?'secondary':'primary'} onClick={()=>model.finishTransfer(c.id)}>{c.label}</button>)}<button className="secondary" onClick={()=>model.finishTransfer(null)}>{vi?'Quay lại':'Cancel'}</button></div>
    </dialog>
}
