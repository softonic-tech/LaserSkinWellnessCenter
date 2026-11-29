'use client';
import type {ReactNode} from 'react';
import SiteFrame from './SiteFrame';

export type LegalPart =
  | {kind:'h2'; text:string}
  | {kind:'h3'; text:string}
  | {kind:'p'; text:ReactNode}
  | {kind:'ul'; items:string[]};

export default function LegalPage({title, parts}:{title:string; parts:LegalPart[]}){
  return <SiteFrame>
    <section className="lg-hero">
      <div>
        <p className="lg-crumb"><a href="/">Home</a> / {title}</p>
        <h1>{title}</h1>
      </div>
    </section>
    <article className="lg-body">
      {parts.map((part,i)=>{
        if(part.kind==='h2') return <h2 key={i}>{part.text}</h2>;
        if(part.kind==='h3') return <h3 key={i}>{part.text}</h3>;
        if(part.kind==='ul') return <ul key={i}>{part.items.map(item=><li key={item}>{item}</li>)}</ul>;
        return <p key={i}>{part.text}</p>;
      })}
    </article>
  </SiteFrame>;
}
