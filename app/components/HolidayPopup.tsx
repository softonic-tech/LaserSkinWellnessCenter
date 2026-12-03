'use client';
import {useEffect,useState} from 'react';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const KEY='lsw-holiday-2026';

const offers:{day:number; name:string; price:string; note:string}[]=[
  {day:1, name:'Lip Filler', price:'$550 per syringe', note:'Holiday price'},
  {day:2, name:'Carbon Laser Facial', price:'$175 per treatment', note:'Save $75 · Reg. $250'},
  {day:3, name:'Xeomin Tox', price:'$9 per unit', note:'60-unit minimum · Save $3 per unit · Reg. $12/unit'},
  {day:4, name:'Pico Laser for Pigmentation', price:'$199 per session', note:'Save $51 · Reg. $250'},
  {day:5, name:'Facial Balancing', price:'Buy 3 syringes', note:'Save 50% on the 4th syringe'},
  {day:6, name:'Oligio X Face & Neck', price:'$1,799 for 3 sessions', note:'Save $300 · Reg. $2,100'},
  {day:7, name:'Gift Card Day', price:'$150 card + $20 January credit', note:'Or pay $200 for a $250 card · Save $50'},
  {day:8, name:'Pico Tattoo Removal', price:'Small $150 / Medium $175', note:'Save $25 on small · $50 on medium'},
  {day:9, name:'Holiday Bright Eyes', price:'$3,199 for the package', note:'2 Cellenis Derma + 4 Light Eyes treatments'},
  {day:10, name:'Liquid BBL', price:'$500 off', note:'400 mL minimum'},
  {day:11, name:'VI Peel + Tox', price:'$749', note:'Save up to $226 · 1 VI Peel + up to 50 units of tox'},
  {day:12, name:'Tox + Filler Finale', price:'$1,100', note:'Save up to $300 · 1 syringe HA filler + up to 50 units of tox'}
];

type Phase='hidden'|'preview'|'daily'|'finale';

function campaign(now=new Date()):{phase:Phase; revealed:number}{
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const num=(type:string)=>Number(parts.find(part=>part.type===type)?.value);
  const year=num('year');
  const month=num('month');
  const day=num('day');
  if(year>2026||(year===2026&&month===12&&day>15))return {phase:'hidden',revealed:0};
  if(year<2026||month<12)return {phase:'preview',revealed:12};
  if(day<=12)return {phase:'daily',revealed:day};
  return {phase:'finale',revealed:12};
}

export default function HolidayPopup(){
  const [open,setOpen]=useState(false);
  const [phase,setPhase]=useState<Phase>('hidden');
  const [revealed,setRevealed]=useState(0);
  const [index,setIndex]=useState(0);
  const [pause,setPause]=useState(false);

  const live=offers.filter(offer=>offer.day<=revealed);
  const count=live.length;
  const upcoming=offers.find(offer=>offer.day>revealed);

  useEffect(()=>{
    const next=campaign();
    setPhase(next.phase);
    setRevealed(next.revealed);
    if(next.phase==='hidden')return;
    try{if(sessionStorage.getItem(KEY)==='1')return;}catch{}
    setOpen(true);
  },[]);

  useEffect(()=>{
    if(!open)return;
    const prev=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){
        setOpen(false);
        try{sessionStorage.setItem(KEY,'1');}catch{}
      }
    };
    window.addEventListener('keydown',onKey);
    return ()=>{document.body.style.overflow=prev;window.removeEventListener('keydown',onKey);};
  },[open]);

  useEffect(()=>{
    if(!open)return;
    const onKey=(event:KeyboardEvent)=>{
      if(event.key!=='ArrowRight'&&event.key!=='ArrowLeft')return;
      const step=event.key==='ArrowRight'?1:-1;
      setIndex(i=>(i+step+count)%count);
    };
    window.addEventListener('keydown',onKey);
    return ()=>window.removeEventListener('keydown',onKey);
  },[open,count]);

  useEffect(()=>{
    if(!open||pause||count<2)return;
    const id=window.setInterval(()=>setIndex(i=>(i+1)%count),4800);
    return ()=>window.clearInterval(id);
  },[open,pause,count]);

  const close=()=>{
    setOpen(false);
    try{sessionStorage.setItem(KEY,'1');}catch{}
  };
  const go=(step:1|-1)=>setIndex(i=>(i+step+count)%count);

  if(!open||count===0)return null;

  const lead=phase==='finale'
    ?'All 12 holiday specials are available through December 15.'
    :phase==='daily'
      ?'A new special opens each morning. Every offer is available December 13–15.'
      :'Starts December 1. A new special opens each day through December 12.';

  return (
    <div className="hol-back" role="presentation" onClick={close}>
      <div className="hol-panel" role="dialog" aria-modal="true" aria-labelledby="hol-title" onClick={event=>event.stopPropagation()} onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)} onFocus={()=>setPause(true)} onBlur={()=>setPause(false)}>
        <button type="button" className="hol-x" onClick={close} aria-label="Close holiday specials"><X size={20}/></button>
        <p className="hol-kicker">Laser Skin &amp; Wellness Center</p>
        <h2 id="hol-title">12 Days of Christmas</h2>
        <p className="hol-dates">December 1–12, 2026</p>
        <p className="hol-lead">{lead}</p>
        <div className="hol-stage">
          <button type="button" className="hol-nav prev" onClick={()=>go(-1)} aria-label="Previous offer"><ChevronLeft size={22}/></button>
          <div className="hol-stack" aria-live="polite">
            {(count>2?[2,1,0]:count>1?[1,0]:[0]).map(depth=>{
              const offer=live[(index+depth)%count];
              return <article key={offer.day} className={depth===0?'hol-card front':'hol-card back d'+depth} aria-hidden={depth!==0}>
                {depth===0&&<>
                  <span>December {offer.day}</span>
                  <strong>{offer.name}</strong>
                  <em>{offer.price}</em>
                  <small>{offer.note}</small>
                </>}
              </article>;
            })}
          </div>
          <button type="button" className="hol-nav next" onClick={()=>go(1)} aria-label="Next offer"><ChevronRight size={22}/></button>
        </div>
        <p className="hol-count">{index+1} of {count}</p>
        <div className="hol-dots" role="tablist" aria-label="Holiday offers">
          {live.map((offer,i)=><button key={offer.day} type="button" className={i===index?'on':''} aria-label={'December '+offer.day+', '+offer.name} aria-selected={i===index} onClick={()=>setIndex(i)}/>)}
        </div>
        {upcoming?<p className="hol-next">Next reveal: December {upcoming.day}</p>:null}
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book a Consultation</a>
        <p className="hol-fine">Offers subject to availability, consultation and treatment eligibility. Offers cannot be combined with other discounts. Gift card promotional credit is separate from the gift card balance. Terms and redemption dates available at purchase.</p>
      </div>
    </div>
  );
}
