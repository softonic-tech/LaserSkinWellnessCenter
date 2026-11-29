'use client';
import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

type Item = {name:string; href:string; note?:string; sub?:boolean};

const bodyLeft:Item[]=[
  {name:'Liquid BBL', href:'/liquid-bbl', note:'Volume without surgery'},
  {name:'Body Contouring', href:'/body-contouring', note:'Shape and smooth'},
  {name:'Laser Hair Removal', href:'/laser-hair-removal', note:'Lasting hair reduction'},
  {name:'Non-Surgical BBL with AlloClae', href:'/non-surgical-bbl-with-alloclae', note:'Allograft fat for shape'},
];
const bodyRight:Item[]=[
  {name:'Liquid Lipo', href:'/liquid-lipo', note:'Injectable fat reduction'},
  {name:'Body Sculpting', href:'/body-sculpting', note:'Muscle definition'},
  {name:'Weight Loss Program', href:'/weight-loss-program', note:'Physician-guided plan'},
  {name:'Oligio Skin Tightening', href:'/skin-tightening', note:'Radiofrequency firming'},
];
const faceBefore:Item[]=[
  {name:'Botox', href:'/botox', note:'Softens expression lines'},
];
const fillers:Item={name:'Fillers', href:'/fillers', note:'Restore facial volume'};
const fillerAreas:Item[]=[
  {name:'Lips', href:'/fillers/lips', note:'Shape and fullness'},
  {name:'Cheeks', href:'/fillers/cheeks', note:'Lift and contour'},
  {name:'Jawline', href:'/fillers/jawline', note:'A sharper profile'},
  {name:'Chin', href:'/fillers/chin', note:'Balance and projection'},
];
const faceAfter:Item[]=[
  {name:'Microneedling with PRP', href:'/microneedling-with-prp', note:'Texture, tone, and scars'},
  {name:'Plant Stem Cells', href:'/exoe', note:'EXOE skin renewal'},
  {name:'VI Chemical Peel', href:'/vi-chemical-peel', note:'Tone and clarity'},
];
const faceRight:Item[]=[
  {name:'Laser Genesis', href:'/laser-genesis', note:'Pores, redness, texture'},
  {name:'Facials', href:'/facials', note:'Custom skin treatments'},
  {name:'Plasma Bio Stimulator', href:'/cellenis-derma', note:'Glow from your platelets'},
  {name:'Hair Growth Treatment', href:'/derive', note:'Support for thinning hair'},
  {name:'Oligio Skin Tightening', href:'/skin-tightening', note:'Firm the face and neck'},
  {name:'Peptide Therapy', href:'/peptide-therapy', note:'Collagen and hydration'},
];

export default function TreatmentMenu({onNavigate}:{onNavigate:()=>void}){
  const [areas,setAreas]=useState(false);
  const item=({name,href,note,sub}:Item)=>(
    <a key={name} className={sub?'mega-link sub':'mega-link'} href={href} onClick={onNavigate}>
      <span>{name}</span>
      {note?<small>{note}</small>:null}
    </a>
  );
  return (
    <div className="dropdown mega" aria-label="Signature treatments">
      <div className="mega-board">
        <section>
          <p>Body</p>
          <div className="mega-split">
            <div>{bodyLeft.map(item)}</div>
            <div>{bodyRight.map(item)}</div>
          </div>
        </section>
        <section>
          <p>Face</p>
          <div className="mega-split">
            <div>
              {faceBefore.map(item)}
              <div className={areas?'mega-fly open':'mega-fly'}>
                <a className="mega-link" href={fillers.href} onClick={onNavigate}>
                  <span>{fillers.name}</span>
                  <small>{fillers.note}</small>
                </a>
                <button type="button" className="mega-caret" aria-expanded={areas} aria-label="Filler areas" onClick={()=>setAreas(v=>!v)}><ChevronDown size={16}/></button>
                <div className="mega-pop">{fillerAreas.map(item)}</div>
              </div>
              {faceAfter.map(item)}
            </div>
            <div>{faceRight.map(item)}</div>
          </div>
        </section>
      </div>
    </div>
  );
}
