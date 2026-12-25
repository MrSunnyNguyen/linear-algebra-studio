// Seasonal objects share a clock only for the transition to the full-screen show.
export function festivities(desk, reduce, tr, show) {
 const colors=['#ffbb55','#fb6171','#67efcb','#ffe89b'];
 const timers=new Set(), particles=new Set();
 let busy=false;
 const later=(fn,ms)=>{const id=setTimeout(()=>{timers.delete(id);fn()},ms);timers.add(id)};
 function swing(el,root=false){
   if(reduce)return;
   el.style.transformOrigin=root?'50% 100%':'50% 0%';
   el.getAnimations().forEach(a=>a.cancel());
   const frames=Array.from({length:91},(_,i)=>{
     const t=i/90;
     const angle=(root?6:20)*Math.exp(-(root?5:4)*t)*Math.sin(Math.PI*t*(root?5:8));
     return {rotate:angle+'deg'};
   });
   el.animate(frames,{duration:root?2450:2050});
 }
 function toggle(el,hang=true){
   const off=el.classList.toggle('unlit');
   el.setAttribute('aria-pressed',String(!off));
   if(hang)swing(el);
   const click=new Audio('/winter/switch.wav');
   click.volume=desk.effects/100;
   click.play().catch(()=>{});
 }
 function dust(x,y,snow=false,distance=75){
   if(reduce)return;
   const p=document.createElement('span');
   p.className='winter-mote';p.textContent=snow?'❄':Math.random()<.5?'✦':'★';
   p.style.cssText='left:'+x+'px;top:'+y+'px;color:'+(snow?'#ecfbff':'#ffe597')+';font-size:'+(7+Math.random()*8)+'px';
   document.body.append(p);particles.add(p);
   const dx=(Math.random()-.5)*75;
   p.animate([{transform:'translateY(0)'},{transform:'translate('+dx*.45+'px,-9px)',offset:.15},{transform:'translate('+dx+'px,'+distance+'px) rotate(165deg)',opacity:0}],850+Math.random()*800).onfinish=()=>{particles.delete(p);p.remove()};
 }
 function spray(el){
   const r=el.getBoundingClientRect();
   for(let i=0;i<22;i++)later(()=>dust(r.left+r.width*(i%2?.27:.73),r.top+r.height*.45,true,115),i*34);
 }
 function open(el,snow=false){
   if(busy)return;
   busy=true;
   const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.32;
   el.classList.add('unwrapped');
   if(snow)later(()=>el.style.setProperty('--pack','0%'),420);
   if(snow)for(let i=0;i<24;i++)dust(x+(Math.random()-.5)*r.width,y,true,r.height*.72);
   if(!reduce){
     const star=document.createElement('span'),radius=Math.min(innerWidth*.2,96);
     star.className='flying-gold';document.body.append(star);particles.add(star);
     const frames=Array.from({length:81},(_,i)=>{
       const t=i/80,u=t*t*(3-2*t),s=8+(radius-8)*u,
         cx=x+(innerWidth*.5-x)*u,cy=y+(innerHeight*.38-y)*u-55*Math.sin(t*Math.PI);
       if(i%2===0)later(()=>dust(cx,cy+s*.7),i*25);
       return {transform:'translate('+cx+'px,'+cy+'px) rotate('+(t*2*Math.PI-.195)+'rad) scale('+s/100+')'};
     });
     star.animate(frames,{duration:2000,fill:'both'});
     later(()=>{star.remove();particles.delete(star)},2000);
   }
   later(()=>{show();el.style.setProperty('--pack','0%');el.classList.remove('unwrapped');busy=false},reduce?0:2000);
 }
 function bind(el,label,fn){
   el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);
   el.onclick=e=>{e.stopPropagation();e.preventDefault();fn()};
   el.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();e.stopPropagation();el.click()}};
 }
 function jewel(el){el.setAttribute('aria-pressed','true');bind(el,tr('Bauble','Quả châu'),()=>toggle(el,false))}
 function rack(root,kind,count=3){
   root.replaceChildren();root.classList.add('rack',kind);root.removeAttribute('aria-hidden');
   const name={strand:['Light','Đèn'],baubles:['Bauble','Quả châu'],lanterns:['Lantern','Đèn lồng'],candles:['Candle','Nến'],gifts:['Gift','Quà'],stars:['Star','Sao']}[kind];
   for(let i=0;i<count;i++){
     const el=document.createElement('span');
     el.style.cssText='--tone:'+colors[(i+1)%4]+';--dip:'+(count>3?Math.sin(Math.PI*(i+.5)/count*(count>10?2:1))**2*11:[7,0,9][i])+'px;--lag:'+-i*.43+'s';
     el.innerHTML=kind==='gifts'?'<i class="parcel"><b></b></i>':'<i><b></b></i>';
     if(kind!=='gifts'&&kind!=='stars')el.setAttribute('aria-pressed','true');
     bind(el,tr(...name)+' '+(i+1),()=>{
       if(kind==='gifts'){desk.unlock();open(el)}
       else if(kind==='stars')swing(el);
       else toggle(el,kind!=='candles');
     });
     root.append(el);
   }
 }
 return {rack,open,spray,swing,toggle,jewel,clear(){timers.forEach(clearTimeout);particles.forEach(p=>p.remove())}};
}
