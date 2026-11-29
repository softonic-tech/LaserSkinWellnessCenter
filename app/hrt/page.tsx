'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is HRT?'],
  ['#types','Types of HRT'],
  ['#expect','What to Expect'],
  ['#timeline','How Long It Takes'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#benefits','Benefits'],
  ['#cost','Cost in Chicago'],
  ['#why','Your Care Plan'],
  ['#faq','FAQs']
];
const types:[string,string][]=[
  ['Estrogen therapy','Used around perimenopause and menopause for hot flashes, night sweats, vaginal dryness, mood, and sleep.'],
  ['Progesterone therapy','Balances estrogen, especially when the uterus is still present. It can steady cycles, mood, anxiety, and sleep, and it protects the uterine lining.'],
  ['Estrogen and progesterone','Both hormones together, for a wider set of menopause symptoms, when estrogen alone is not the right fit.'],
  ['Testosterone replacement','For men with low testosterone: fatigue, less muscle, low libido, brain fog, and mood changes.']
];
const steps:[string,string][]=[
  ['Consultation','A one-to-one visit covers your history, symptoms, and goals, and looks for a hormone imbalance behind how you feel.'],
  ['Lab testing','Blood work shows where your levels sit, so the plan is based on numbers as well as symptoms.'],
  ['A personal plan','You go over the results and choose a path that fits your life and your long-term health.'],
  ['How it is given','Pills, creams, injections, or pellets. The form depends on your body and what you will actually keep up with.'],
  ['Follow-up','Levels and symptoms are checked over time. The prescription is adjusted as your needs change.']
];
const benefits=[
  'Better sleep and more restful nights',
  'Clearer focus',
  'Libido and sexual wellness',
  'Muscle and bone support',
  'Hormones that have dropped with age',
  'Fewer hot flashes and night sweats',
  'More energy, less of the drained feeling',
  'A steadier mood'
];
const faqs=[
  {q:'Do you use bioidentical hormones?',a:'Yes. Bioidentical hormones are matched to the structure the body already makes. They are used for fatigue, low libido, mood changes, and sleep, with a plan set to you.'},
  {q:'How does HRT help with menopause?',a:'It replaces what has fallen, which can ease hot flashes, night sweats, mood changes, and sexual comfort. It may also support bone. There are risks, and each person is reviewed so the benefit stays ahead of those risks.'},
  {q:'What is different about care here?',a:'It starts with a full consult and a plan written for your goals, then follow-up so you are not left to manage it alone.'},
  {q:'How long until HRT starts working?',a:'Some people notice sleep, mood, or energy within a few weeks. Metabolism, libido, and a stable balance often take several months.'},
  {q:'Is HRT covered by insurance?',a:'Sometimes, in part. Coverage depends on the plan. Out-of-pocket cost is reviewed with you at the consult.'}
];

export default function Hrt(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="ac-hero hr-hero">
      <div>
        <h1>HRT<br/>in Chicago, IL</h1>
        <p>Hormone replacement therapy for fatigue, sleep, mood, weight changes, brain fog, and the symptoms of perimenopause, menopause, or andropause.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/hrt/hero.webp" alt="Hormone replacement therapy in Chicago"/>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split ac-media" id="what">
      <img src="/images/hrt/about.webp" alt="Hormone replacement therapy consultation"/>
      <div>
        <h2>What Is <span>Hormone Replacement Therapy?</span></h2>
        <p>HRT supplements hormones the body is no longer making enough of, often estrogen, progesterone, or testosterone. Aging, stress, and the menopause or andropause shift are common reasons levels drop.</p>
        <p>The goal is fewer hot flashes and night sweats, steadier energy and mood, and a libido and mental clarity that feel like yours again. The mix is set from your history, your labs, and what you want long term.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="types">
      <h2>Types of <span>HRT</span></h2>
      <p className="lp-lead">The hormone, and the combination, depend on your symptoms and your health history.</p>
      <ul className="ac-cards">{types.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel" id="expect">
      <h2>What to Expect <span>During Hormone Therapy</span></h2>
      <p className="lp-lead">Care is ongoing. The first visits find the imbalance. Later visits keep the dose matched to how you feel.</p>
      <div className="ac-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <img src="/images/hrt/expect.webp" alt="Follow-up for hormone therapy"/>
      </div>
    </section>

    <section className="lp-panel alt" id="timeline">
      <h2>How Long Does <span>HRT Take?</span></h2>
      <p className="lp-lead">Sleep, mood, or energy can shift within a few weeks. Metabolism, libido, and a stable balance often take several months. The timeline follows your levels, your health, and the form of therapy. Follow-up is part of keeping it safe and effective.</p>
    </section>

    <section className="ex-band hr-band" id="fit">
      <div className="ex-fit-head">
        <h2>Who Is a Good <span>Candidate?</span></h2>
        <p>Adults whose symptoms are not explained by another condition, and whose levels are no longer where they should be. A consult reviews history, lifestyle, and labs before anything is prescribed.</p>
      </div>
      <div className="ex-fit-row ac-fit">
        <div className="hr-who">
          <article>
            <h3>Women</h3>
            <p>Often during perimenopause or menopause, when vaginal dryness, night sweats, mood, and broken sleep start to run the day. Therapy is there to make that transition more comfortable.</p>
          </article>
          <article>
            <h3>Men</h3>
            <p>When age-related decline shows up as low energy, less strength, or fog. Restoring a healthy testosterone level can support vitality after the workup says it is appropriate.</p>
          </article>
        </div>
        <img src="/images/hrt/fit.webp" alt="Women and men who may be candidates for HRT"/>
      </div>
    </section>

    <section className="lp-panel" id="benefits">
      <h2>Benefits of <span>HRT</span></h2>
      <p className="lp-lead">What patients most often want back: sleep, focus, energy, and relief from the symptoms that interrupt the day.</p>
      <ul className="hr-perks">{benefits.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="fl-cost hr-cost" id="cost">
      <div>
        <h2>HRT Cost<br/>in Chicago, IL</h2>
        <p>$400 to $700 per month is the typical range. It depends on the hormones, the form, and how closely you are followed.</p>
        <p>Labs and the first visit may be billed separately. Some parts of HRT are covered by insurance, and some are not. Your plan decides the out-of-pocket cost.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-why" id="why">
      <h2>A Plan Built Around <span>How You Feel</span></h2>
      <p>Providers review your history and labs, then prescribe with follow-up. The aim is energy, a steadier mood, and comfort you can feel in daily life, including skin that feels softer over time. You stay informed at each step.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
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

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>
  </SiteFrame>;
}
