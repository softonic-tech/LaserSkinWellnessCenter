'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is Peptide\nTherapy?'],
  ['#consult','Your Consultation'],
  ['#expect','What to Expect'],
  ['#aftercare','Aftercare'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#benefits','Benefits'],
  ['#cost','Cost in Chicago'],
  ['#why','Anti-Aging Benefits'],
  ['#faq','FAQs']
];
const steps:[string,string][]=[
  ['Skin assessment','The visit starts with your skin type, texture, and the areas you want to change, so the plan fits you.'],
  ['Preparation','The area is cleansed. A numbing cream can be used if you need it.'],
  ['Peptide application','The peptide solution goes on with a delivery method chosen to help it absorb and signal repair.'],
  ['After the visit','You leave with care instructions. Redness or mild sensitivity can show up and usually settles quickly.'],
  ['Follow-up','A series may be suggested. Later visits track the change and adjust the plan.']
];
const fit=[
  'Fine lines, dullness, or skin that has lost elasticity',
  'Uneven texture you want smoother',
  'A non-invasive visit with little downtime',
  'Fatigue or physical stress you want to support at a cellular level',
  'Skin care paired with a broader wellness plan'
];
const benefits:[string,string][]=[
  ['More collagen','Peptides signal the skin to make collagen, which softens lines and supports firmness.'],
  ['Cellular energy','They support the cell’s energy and the repair work skin does on its own.'],
  ['A wider wellness effect','Some peptides are also used to support cell renewal beyond the skin, including how you feel day to day.'],
  ['Little downtime','Most people go back to their day right after the visit.']
];
const factors=[
  'How many sessions the plan needs',
  'Which peptides are used',
  'Whether another treatment is added'
];
const faqs=[
  {q:'Are peptide injectables safe?',a:'They are considered safe when a trained provider gives them. They are used to support repair, wound healing, and a fresher look. Some peptides also nudge the body’s own growth-hormone signals. Synthetic peptides are made to mimic processes the body already uses.'},
  {q:'Can it support lean muscle and blood sugar?',a:'The same family of treatments is used for cellular repair, skin, and broader wellness. Patients also report support for lean muscle, energy, and metabolic health. A skin plan and a weight plan can sit side by side when that is the goal.'},
  {q:'Why do some people choose human growth hormone instead?',a:'HGH acts on growth hormone more directly, often through the pituitary signal. Peptide therapy is the gentler, more targeted option. It works with the body’s own systems instead of replacing a hormone outright.'},
  {q:'How long until I see a change?',a:'It builds. Texture and firmness often start to shift within a few weeks, and the change continues over the following months of steady treatment.'},
  {q:'How much does peptide therapy cost?',a:'In Chicago, a session typically runs $300 to $800. The quote depends on the plan and the areas treated.'}
];

export default function PeptideTherapy(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="ac-hero pt-hero">
      <div>
        <h1>Peptide Therapy<br/>for Skin<br/>Rejuvenation<br/>in Chicago, IL</h1>
        <p>Short chains of amino acids that tell the skin to repair. The aim is smoother texture, better hydration, and a fresher look, without a long recovery.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/pt/hero.webp" alt="Peptide therapy for skin rejuvenation"/>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split ac-media" id="what">
      <img src="/images/pt/about.webp" alt="Skin rejuvenation with peptide therapy"/>
      <div>
        <h2>What Is <span>Peptide Therapy?</span></h2>
        <p>Peptides are short amino-acid chains. In this treatment they signal skin cells to make more collagen and elastin, hold water, and strengthen the barrier.</p>
        <p>That is a different path from a cream sitting on the surface. The visit is minimally invasive and meant to improve how skin looks and feels over a series, not in a single afternoon.</p>
        <p>People come in for fine lines, wrinkles, uneven texture, and dullness.</p>
      </div>
    </section>

    <section className="fl-split ac-media" id="consult">
      <div>
        <h2>Your Initial <span>Consultation</span></h2>
        <p>The first visit is a look at your skin, the concerns you want to change, and whether peptides are the right tool.</p>
        <p>You leave with a plan: what will be used, what the result can look like, and how to care for skin afterward. That conversation is what keeps the treatment specific to you.</p>
      </div>
      <img src="/images/pt/consult.webp" alt="Consultation for peptide skin therapy"/>
    </section>

    <section className="lp-panel alt" id="expect">
      <h2>What to Expect <span>During Your Visit</span></h2>
      <p className="lp-lead">The appointment is in the office. Most of the time is assessment, prep, and application.</p>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-split ac-media" id="aftercare">
      <img src="/images/pt/aftercare.webp" alt="Skin after peptide therapy"/>
      <div>
        <h2>Aftercare <span>Recommendations</span></h2>
        <p>Keep the skin clean and skip rubbing the area. Use a gentle routine and a broad-spectrum sunscreen every day.</p>
        <p>Drink water, and give the skin a few days away from harsh scrubs, heat, and long sun. It will be more sensitive while it settles.</p>
      </div>
    </section>

    <section className="lp-panel" id="fit">
      <h2>Who Is a Good <span>Candidate?</span></h2>
      <p className="lp-lead">Peptide therapy is for people who want healthier skin and support for the signs of aging, with a plan matched to their skin.</p>
      <ul className="fl-checks ac-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="ex-band pt-band" id="benefits">
      <div className="ex-fit-head">
        <h2>Benefits of <span>Peptide Therapy</span></h2>
        <p>Collagen support, repair, and a visit you can fit around a normal day.</p>
      </div>
      <div className="ex-fit-row ac-fit">
        <ul className="fl-checks">{benefits.map(([title,body])=><li key={title}><strong>{title}.</strong> {body}</li>)}</ul>
        <img src="/images/pt/benefits.webp" alt="Firmer, more even skin after peptide therapy"/>
      </div>
    </section>

    <section className="ac-cost" id="cost">
      <h2>Peptide Therapy Cost in Chicago, IL</h2>
      <p className="ac-price">$300 – $800</p>
      <p>Per session. Your consult includes a personal estimate based on the plan and the areas treated.</p>
      <ul>{factors.map(item=><li key={item}>{item}</li>)}</ul>
      <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
    </section>

    <section className="fl-split ac-media" id="why">
      <div>
        <h2>Anti-Aging Benefits, <span>and How You Feel</span></h2>
        <p>The Chicago plan is built for the look you want and for wellness around it. Patients also talk about energy, sleep, hair, and mental clarity as peptides support cells under the surface.</p>
        <p>The provider sets the peptides and the schedule. Results are tracked, not guessed.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/pt/doctor.webp" alt="Dr. Shermi Parikh"/>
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

    <section className="fl-why">
      <h2>Restore Your Skin, <span>and Your Energy</span></h2>
      <p>Schedule a peptide therapy consultation at Laser Skin & Wellness Center. The plan is built around your skin and your goals.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>
  </SiteFrame>;
}
