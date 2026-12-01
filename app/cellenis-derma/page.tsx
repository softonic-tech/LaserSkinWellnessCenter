'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is\nCellenis Derma?'],
  ['#how','How It Works'],
  ['#benefits','Benefits'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#procedure','What to Expect'],
  ['#cost','Cost in Chicago'],
  ['#results','How Long Results\nLast'],
  ['#faq','FAQs']
];
const benefits:[string,string][]=[
  ['Collagen and elastin','Firms the skin and softens the look of fine lines and wrinkles.'],
  ['Texture and tone','Smooths rough patches, softens acne scars, and eases uneven pigment.'],
  ['Hydration','Helps the skin hold moisture so it looks plumper and more radiant.'],
  ['Early aging','Softens crow\'s feet, smile lines, and forehead lines using your own plasma.'],
  ['Natural repair','Growth factors from your blood support the cells that are already there.'],
  ['Little downtime','Most people return to the day. Redness or swelling usually settles in a few days.'],
  ['Your own plasma','The material comes from you, so the chance of an allergic reaction stays low.'],
  ['Many areas','Used on the face, neck, chest, and hands, including under the eyes and along the jaw.']
];
const fit=[
  'Fine lines, wrinkles, or skin that feels less firm',
  'Acne scars, uneven texture, or pigment',
  'Skin that needs hydration and a natural glow',
  'A visit with little downtime',
  'A natural option instead of synthetic filler',
  'Early aging, before considering surgery'
];
const avoid=[
  'A blood disorder or a clotting problem',
  'Pregnancy or breastfeeding',
  'An active skin infection or inflammation',
  'Blood-thinning medication that can affect healing'
];
const steps:[string,string][]=[
  ['Preparation','Stay hydrated, and skip alcohol and blood-thinning medication beforehand. A numbing cream can be used if the plan includes injections or microneedling.'],
  ['Blood draw','A small sample is taken from the arm and spun so the platelet-rich plasma separates from the rest of the blood.'],
  ['Application','The plasma is injected into the areas in the plan. Growth factors start supporting collagen and elastin right away.'],
  ['Aftercare','Redness, swelling, or a bruise can show and usually settles in 2 to 4 days. Skip direct sun, hard workouts, and harsh products for a few days.']
];
const lasts:[string,string][]=[
  ['Up to 12 months','Two sessions can hold the change for about a year.'],
  ['18 months or longer','A series of two or three treatments often lasts longer.'],
  ['Maintenance','A visit every 6 to 12 months keeps the improvement going.']
];
const faqs=[
  {q:'How is Cellenis Derma PRP made?',a:'It starts with a simple blood draw. The blood is processed in a system that concentrates and restructures the proteins, so the plasma can support tissue and add a soft volumizing effect.'},
  {q:'What happens during the treatment?',a:'A numbing cream may be applied. Once the plasma is ready, it is injected into the planned areas. The injection itself takes about 30 minutes. Mild redness or swelling can show and usually fades quickly.'},
  {q:'How many treatments are needed?',a:'Most people do two or three sessions. The number depends on the goal, and that is settled at the consultation.'},
  {q:'What is Cellenis Derma PRP?',a:'It is a regenerative treatment made from your own blood. It supports the dermis and collagen so the skin can regain volume, elasticity, and a healthier look.'},
  {q:'How does it work?',a:'Platelet-rich plasma forms a natural support in the skin. Proteins and growth factors are released over time, which supports repair, hydration, and longer-term renewal.'},
  {q:'What is PRP?',a:'Platelet-rich plasma is the part of blood that carries healing proteins and growth factors. On the skin it supports cell turnover, tissue repair, and collagen.'}
];

export default function CellenisDerma(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero pb-hero">
      <div>
        <h1>Cellenis Derma<br/>in Chicago, IL</h1>
        <p>Cellenis Derma is a platelet-rich plasma treatment for fine lines, dull skin, and lost elasticity. It uses your own platelets to support collagen, with no surgery and no synthetic filler.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split pb-media" id="what">
      <img src="/images/pb/about.webp" alt="Skin suited to a Cellenis Derma treatment"/>
      <div>
        <h2>What Is <span>Cellenis Derma?</span></h2>
        <p>Cellenis Derma is a platelet-rich plasma treatment that uses growth factors from your own blood to support collagen and elastin. The result is smoother, firmer skin, without synthetic filler.</p>
        <p>A small blood sample is drawn, spun, and placed back into the areas you want to treat. The processing keeps white blood cells low, which means less inflammation than a standard PRP prep, and a higher yield of the cells that do the repair.</p>
        <p>It is used on the face, neck, chest, and hands, and in places filler is often avoided, such as under the eyes, around the mouth, and along the jaw.</p>
      </div>
    </section>

    <section className="fl-split alt pb-media" id="how">
      <div>
        <h2>How <span>Cellenis Derma</span> Works</h2>
        <p>The visit starts with a blood draw, usually from the arm. The sample is spun so the platelet-rich plasma separates from the rest of the blood.</p>
        <p>That plasma is then injected into the concern. Growth factors and proteins support collagen, cell turnover, and hydration. Texture, elasticity, and moisture usually start to change over the following weeks. Because the material is yours, the chance of a reaction stays low. The visit is about an hour.</p>
      </div>
      <img src="/images/pb/how.webp" alt="Natural-looking skin after regenerative treatment"/>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of Cellenis Derma</h2>
      <p className="lp-lead">Most people notice a change within a few weeks. Collagen keeps building after that.</p>
      <ul className="pb-perks">{benefits.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Who Is a Good <span>Candidate?</span></h2>
        <p>Cellenis Derma suits a wide range of skin types, for both men and women, when the goal is natural rejuvenation without surgery.</p>
      </div>
      <div className="ex-fit-row pb-fit">
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/pb/fit.webp" alt="Candidate for Cellenis Derma"/>
      </div>
      <div className="pb-avoid">
        <h3>Who Should Wait</h3>
        <ul className="fl-checks">{avoid.map(item=><li key={item}>{item}</li>)}</ul>
        <p>A consultation confirms whether this is the right plan for your skin.</p>
      </div>
    </section>

    <section className="lp-panel" id="procedure">
      <h2>What to <span>Expect</span></h2>
      <p className="lp-lead">The visit is usually 45 to 60 minutes and happens in the office. Downtime is short.</p>
      <div className="pb-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body.includes('microneedling')?<>Stay hydrated, and skip alcohol and blood-thinning medication beforehand. A numbing cream can be used if the plan includes injections or <a href="/microneedling-with-exosomes">microneedling</a>.</>:body}</li>)}</ol>
        <img src="/images/pb/procedure.webp" alt="Cellenis Derma applied in the treatment room"/>
      </div>
    </section>

    <section className="fl-cost pb-cost" id="cost">
      <div>
        <h2>Cellenis Derma Cost in Chicago, IL</h2>
        <p>Cellenis Derma in Chicago typically ranges from <strong>$1,500 to $2,500</strong>. Price depends on the plan, how many sessions it includes, and the areas being treated.</p>
        <p>Your provider gives a firm quote at the consultation, after looking at your skin and the result you want.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="lp-panel alt" id="results">
      <h2>How Long <span>Results Last</span></h2>
      <p className="lp-lead">Sun protection, hydration, and a steady routine help the result hold. Smoking and heavy sun can shorten it, and skin keeps aging, so maintenance visits matter.</p>
      <ul className="pb-lasts">{lasts.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="fl-faq faqs" id="faq">
      <h2>Frequently Asked Questions <span>(FAQs)</span></h2>
      <div className="faq-list">{faqs.map((item,i)=>{
        const on=faq===i;
        return <article className={on?'faq on':'faq'} key={item.q}>
          <button type="button" onClick={()=>setFaq(on?-1:i)} aria-expanded={on}>
            <span>{item.q}</span>
            <span className="faq-icon">{on?<ChevronUp size={16}/>:<ChevronRight size={16}/>}</span>
          </button>
          {on&&<p>{item.a}</p>}
        </article>;
      })}</div>
    </section>

    <section className="fl-split pb-media" id="book">
      <div>
        <h2>Book Your <span>Consultation</span></h2>
        <p>If you want a natural way to soften lines, improve texture, or restore volume, Cellenis Derma is built for that, with little downtime.</p>
        <p>The visit is used to look at your skin, talk through the options, and build a plan around the result you want.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/pb/doctor.webp" alt="Consultation at Laser Skin and Wellness Center"/>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>
  </SiteFrame>;
}
