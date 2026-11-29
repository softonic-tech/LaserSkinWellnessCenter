'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is DE|RIVE?'],
  ['#how','How It Works'],
  ['#causes','Causes of\nHair Loss'],
  ['#expect','What to Expect'],
  ['#compare','How It Compares'],
  ['#benefits','Benefits'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#cost','Cost in Chicago'],
  ['#faq','FAQs']
];
const steps:[string,string][]=[
  ['Scalp preparation','The scalp is cleansed so oil and buildup are gone and the serum can absorb.'],
  ['Application','A few drops are massaged into the scalp. It can be used on its own, or with microneedling or ultrasound so it reaches further.'],
  ['Follicle activation','Plant exosomes and growth factors signal weak follicles to wake up, including through the Wnt pathway that hair growth depends on.'],
  ['Circulation','Blood flow and oxygen to the scalp increase, so follicles get the nutrients they need.'],
  ['Strength over time','Regular use hydrates the scalp, calms inflammation, and strengthens the hair shaft.']
];
const causes:[string,string][]=[
  ['Genetics','Pattern hair loss is the most common form, in both men and women.'],
  ['Hormones','Pregnancy, menopause, and thyroid changes can interrupt the growth cycle.'],
  ['Nutrition','Low iron, protein, biotin, folate, or vitamin B12 can weaken hair.'],
  ['Stress and lifestyle','High stress, a poor diet, and smoking are linked with extra shedding.'],
  ['Medical treatment','Autoimmune disease, cancer treatment, and some medications can cause shedding.'],
  ['Aging','Collagen and elastin decline with age, and follicles grow weaker.']
];
const expect:[string,string][]=[
  ['Before','A consultation confirms the serum is a fit. Skip harsh scalp treatments, heavy heat, and chemical dye beforehand. In the office, the scalp is cleansed first.'],
  ['During','The serum goes on the scalp and is massaged in. A visit is usually 30 to 45 minutes. Most people feel a mild tingle.'],
  ['After','There is no downtime. Wait at least 12 hours to wash your hair. At home, twice a day is the usual plan. Thickness often shows in 3 to 6 months.']
];
const compare:[string,string][]=[
  ['Compared with PRP','Both support regrowth. PRP uses a blood draw. DE|RIVE is a plant exosome serum and does not need one. The two can be used together.'],
  ['Compared with medication','Minoxidil and finasteride are daily drugs and can irritate the scalp or affect hormones. DE|RIVE is drug-free and feeds the follicle instead of only stretching the growth cycle.'],
  ['Compared with a transplant','A transplant means incisions, scars, and a long recovery. DE|RIVE has no downtime. It suits earlier thinning. A transplant is for more advanced loss.']
];
const benefits:[string,string][]=[
  ['Drug-free','No synthetic drugs, so it is an option when medication is not the plan.'],
  ['Natural growth','Exosomes and growth factors wake dormant follicles and support the growth cycle.'],
  ['Better circulation','More blood flow brings oxygen and nutrients to the follicle.'],
  ['A calmer scalp','Eases dryness, itch, and irritation so follicles have a healthier base.'],
  ['Works with other care','Pairs with PRP, microneedling, and red light therapy.'],
  ['For men and women','Used for early thinning, stress shedding, and shedding after pregnancy.']
];
const fit=[
  'Early thinning you want to slow down',
  'Weak or dormant follicles',
  'Shedding from stress or after pregnancy',
  'A scalp that is dry, inflamed, or poorly circulated',
  'A drug-free option instead of minoxidil or finasteride',
  'PRP, microneedling, or red light you want to support'
];
const wait=[
  'Complete baldness, or follicles that are no longer active',
  'A scalp infection or condition that needs a specialist first',
  'Anyone expecting a change overnight. Thickness usually shows in 3 to 6 months'
];
const why:[string,string][]=[
  ['Specialists','The team works in non-surgical hair restoration and applies the serum with a plan built around your scalp.'],
  ['Better absorption','Microneedling or ultrasound can be added so more of the serum reaches the follicle.'],
  ['No downtime','You leave and go back to your day.'],
  ['A local plan','Men and women across Chicago come in for fuller, healthier hair.']
];
const faqs=[
  {q:'How long until I see results?',a:'Hair growth is gradual. Most people notice a change over several months of steady treatment, not in the first week.'},
  {q:'Is it safe for all hair types?',a:'Yes. DE|RIVE is a plant-based, drug-free formula for men and women with a range of thinning concerns.'},
  {q:'Can it be combined with PRP or microneedling?',a:'Yes. It pairs with PRP, microneedling, and red light therapy so more of the serum is absorbed and the results can build together.'},
  {q:'Is it a permanent solution?',a:'No. Like most hair support, it needs ongoing use. If you stop, thinning can slowly return.'},
  {q:'Who is not a good candidate?',a:'It may do little for complete baldness or follicles that are fully inactive. A scalp infection or certain scalp conditions should be checked with a specialist first.'}
];

export default function Derive(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero hg-hero">
      <div>
        <h1>DE|RIVE Hair<br/>Support Serum<br/>in Chicago, IL</h1>
        <p>DE|RIVE is a plant-based, drug-free serum for thinning hair and slow growth. Exosomes and growth factors support dormant follicles and scalp circulation, without surgery.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split hg-media" id="what">
      <img src="/images/hg/bottle.webp" alt="DE|RIVE daily hair support serum"/>
      <div>
        <h2>What Is <span>DE|RIVE?</span></h2>
        <p>DE|RIVE Hair Support Serum nourishes the scalp and helps wake hair follicles. It uses plant-based exosomes, growth factors, and calming ingredients instead of medication or surgery.</p>
        <p>It works on circulation, hydration, and follicle strength, and on the things that stall growth: inflammation, poor blood flow, and follicles that have gone quiet.</p>
        <p>It also pairs with <a href="/microneedling-with-prp">PRP and microneedling</a> when the plan calls for deeper absorption.</p>
      </div>
    </section>

    <section className="lp-panel" id="how">
      <h2>How <span>DE|RIVE</span> Works</h2>
      <p className="lp-lead">The serum restores the scalp so follicles can grow thicker, stronger hair.</p>
      <div className="hg-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <img src="/images/hg/apply.webp" alt="Serum worked into the scalp"/>
      </div>
    </section>

    <section className="lp-panel alt" id="causes">
      <h2>Causes of <span>Hair Loss</span></h2>
      <p className="lp-lead">About 1 in 4 Americans notice thinning. Some shedding is normal. Extra loss often traces back to one of these.</p>
      <ul className="hg-cards">{causes.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel" id="expect">
      <h2>What to <span>Expect</span></h2>
      <p className="lp-lead">The visit is non-invasive and you leave with no downtime.</p>
      <ul className="hg-cards tint">{expect.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel alt" id="compare">
      <h2>How <span>DE|RIVE</span> Compares</h2>
      <ul className="hg-cards">{compare.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel" id="benefits">
      <h2><span>Benefits</span> of DE|RIVE</h2>
      <p className="lp-lead">A plant-based way to support the scalp, circulation, and follicles that have gone quiet.</p>
      <ul className="hg-cards tint">{benefits.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Who Is a Good <span>Candidate?</span></h2>
        <p>DE|RIVE is for people who want to support thinning hair without surgery or a daily drug.</p>
      </div>
      <div className="ex-fit-row hg-fit">
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/hg/fit.webp" alt="Candidate for DE|RIVE hair support"/>
      </div>
      <div className="hg-wait">
        <h3>Who May See Less Change</h3>
        <ul className="fl-checks">{wait.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="fl-cost hg-cost" id="cost">
      <div>
        <h2>DE|RIVE Cost in Chicago, IL</h2>
        <p>The price depends on how often you come in, and whether the serum is paired with PRP or microneedling. It is a non-surgical option, without the cost of a transplant.</p>
        <p>Your provider gives a firm quote at the consultation, after looking at your scalp and the result you want.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="lp-panel" id="why">
      <h2>Why Patients <span>Trust Us</span></h2>
      <div className="hg-why">
        <ol>{why.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        <img src="/images/hg/doctor.webp" alt="Hair restoration consultation"/>
      </div>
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
