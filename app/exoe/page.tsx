'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is EXOE?'],
  ['#how','How EXOE Works'],
  ['#benefits','Benefits of EXOE'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#compare','EXOE vs Other\nTreatments'],
  ['#process','Treatment Process'],
  ['#cost','EXOE Cost\nin Chicago'],
  ['#results','How Soon Will\nI See Results?'],
  ['#book','Book Your EXOE\nTreatment']
];
const factors=[
  'Reduce inflammation and redness',
  'Stimulate collagen and elastin production',
  'Deeply hydrate the skin with hyaluronic acid',
  'Enhance the skin’s ability to repair itself after aesthetic procedures'
];
const phases:[string,string[]][]=[
  ['D|TOX (Pre-Treatment)',['Applied 7 days before your in-office procedure.','Prepares the skin by detoxifying, hydrating, and optimizing absorption.','Increases cellular exchange and stimulates natural hyaluronic acid production.']],
  ['EXOE (In Office)',['Applied immediately before microneedling, laser, or other aesthetic procedures.','Calms the skin, reduces irritation, and enhances procedure results.','Infuses the skin with anti-inflammatory and regenerative compounds.']],
  ['RE|PAIR (After Treatment)',['Applied for 7 days after treatment to control inflammation and speed recovery.','Increases hydration, cellular proliferation, and collagen synthesis.','Helps skin recover faster, with less redness and downtime.']]
];
const benefits:[string,string,string[]][]=[
  ['b1.svg','Faster Recovery & Less Downtime',['Reduces post-procedure redness, swelling, and irritation.','Speeds healing after microneedling, laser treatments, and chemical peels.']],
  ['b2.svg','Hydration & Skin Barrier Repair',['Stimulates hyaluronic acid production by 200%, keeping skin hydrated.','Strengthens the skin’s natural barrier so moisture stays in.']],
  ['b3.svg','Powerful Anti-Aging Properties',['Increases collagen by 200% and elastin by 900% to improve elasticity.','Helps soften fine lines, wrinkles, and sagging for a firmer look.']],
  ['b4.svg','Safe for All Skin Types',['100% plant-based, non-toxic, and free from synthetic chemicals.','Works on sensitive, acne-prone, and mature skin without irritation.']],
  ['b5.svg','Enhances Other Treatments',['Boosts microneedling, RF, laser resurfacing, and peels.','Supports skin before and after cosmetic procedures.']]
];
const ideal=[
  'Want to improve skin texture, tone, and hydration',
  'Have fine lines, wrinkles, or a loss of elasticity',
  'Have dull, dehydrated, or environmentally damaged skin',
  'Need recovery support after microneedling, RF, laser, or chemical peels',
  'Have sensitive or inflamed skin and want a gentle option'
];
const avoid=[
  'An active skin infection or open wounds in the treatment area',
  'Current use of Accutane or similar medications',
  'A history of autoimmune disease that affects skin healing',
  'Pregnancy or nursing (a consultation is required)',
  'A known allergy to plant-based skincare ingredients'
];
const compare:[string,string,string[],string[]][]=[
  ['EXOE','Uses extracellular nanoparticles to support repair and hydration.',['Speeds healing','Reduces inflammation','Boosts collagen and elastin','No downtime'],['Best results usually take more than one application']],
  ['PRP Therapy','Uses your own blood to stimulate regeneration.',['Uses your own growth factors','Improves collagen production'],['Requires a blood draw','Can cause swelling and bruising']],
  ['Stem Cell Therapy','Involves injections of stem cells for skin renewal.',['Strong regenerative properties','Can address deeper wrinkles'],['Invasive and more expensive','Longer recovery']],
  ['Hyaluronic Acid Serums','Provide surface hydration.',['Easy to use at home','Improves skin hydration'],['No deep skin regeneration','Results are temporary']]
];
const why:[string,string][]=[
  ['Non-invasive and pain-free','No needles, blood draws, or aggressive procedures.'],
  ['Works at a cellular level','Goes past surface hydration to support tissue repair.'],
  ['Pairs with other treatments','Enhances the results of microneedling, lasers, and RF.']
];
const steps:[string,string][]=[
  ['Consultation & Skin Assessment','A skincare expert looks at your skin type and concerns, then we decide whether EXOE works best on its own or paired with microneedling or laser therapy.'],
  ['Pre-Treatment (D|TOX)','You use D|TOX serum at home for 5 to 7 days. It clears impurities, adds hydration, and gets the skin ready to absorb treatment.'],
  ['In-Office EXOE Application','Skin is cleansed, then EXOE is applied before numbing. The paired treatment is performed, and another layer of EXOE goes on afterward to calm inflammation.'],
  ['Recovery (RE|PAIR)','You continue RE|PAIR serum at home for 5 to 7 days. This phase reduces redness, soothes irritation, locks in hydration, and supports longer-term results.']
];
const timeline:[string,string[]][]=[
  ['Right after',['Skin feels hydrated, soothed, and refreshed.','Post-procedure redness or irritation is noticeably lower.']],
  ['2–5 days',['Inflammation keeps settling, and skin looks smoother and more radiant.','Early signs of collagen stimulation start to show.']],
  ['2–4 weeks',['Deeper regeneration and tissue repair take place.','Elasticity, fine lines, and tone look noticeably better.']],
  ['1–2 months',['Collagen and elastin production peak, for a firmer, plumper look.','Lasting hydration supports the skin barrier.']]
];
const faqs=[
  {q:'How long do EXOE results last?',a:'Results vary with skin type and lifestyle, but most people enjoy smoother, firmer skin for several months. Regular treatments and consistent skincare can extend that. A standalone session is usually 30 to 45 minutes. Combined with another procedure, the visit takes longer.'},
  {q:'Is there any downtime with EXOE?',a:'No. Unlike aggressive laser treatments or injectables, EXOE on its own needs no recovery time, and you can return to normal activities right away. It is meant to keep downtime low. Most people see little to no redness, with results showing within a few days.'},
  {q:'Is EXOE safe for all skin types?',a:'Yes. EXOE is a 100% plant-based, non-toxic treatment for all skin types, including sensitive and acne-prone skin. It does not use harsh chemicals, so it is an option for rosacea, hyperpigmentation, and post-inflammatory redness.'},
  {q:'Can I combine EXOE with other treatments?',a:'Yes. EXOE is designed to support microneedling, laser resurfacing, chemical peels, and RF treatments. By lowering inflammation and adding hydration, it can shorten downtime and improve the overall result.'},
  {q:'Does EXOE hurt?',a:'No. Used on its own, EXOE is a topical treatment and is painless. Paired with microneedling or laser therapy, it helps reduce discomfort afterward and speeds healing.'}
];

export default function Exoe(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero ex-hero">
      <div>
        <h1>Transform Your Skin<br/>with EXOE<br/>in Chicago, IL</h1>
        <p>What if you could help your skin heal, restore, and glow without downtime or an invasive procedure? EXOE in Chicago, IL uses plant-based secretory factors that work with your own biology.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split ex-media" id="what">
      <img src="/images/exoe/about.webp" alt="Plant-based EXOE skin revitalization"/>
      <div>
        <h2>What Is <span>EXOE?</span></h2>
        <p>EXOE is a non-invasive skin treatment that uses plant-derived extracellular nanoparticles (PDENs) to support the skin’s own healing. It is biomimetic: it follows the same repair signals the body already uses, rather than acting like a surface serum.</p>
        <p>It can help with post-procedure irritation, early aging, and dehydrated skin. Used alone or with microneedling, laser therapy, or chemical peels, it is meant to speed healing, support collagen, and calm redness. The active factors:</p>
        <ul className="fl-checks">{factors.map(item=><li key={item}>{item}</li>)}</ul>
        <p>EXOE is 100% plant-based, free from synthetic additives, and suitable for all skin types.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="how">
      <h2>How Does <span>EXOE Work?</span></h2>
      <p className="lp-lead">EXOE is a three-step system. Plant-derived nanoparticles are reported to raise collagen and hyaluronic acid production by 200% and elastin by 900%, which is why healing, hydration, and inflammation can improve in fewer sessions.</p>
      <div className="ck-benefits ex-phases">{phases.map(([title,items])=><article key={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of EXOE</h2>
      <p className="lp-lead">EXOE combines healing, hydration, and anti-aging support from plant-based extracellular nanoparticles, for results that go past a traditional serum.</p>
      <div className="ck-benefits">{benefits.map(([icon,title,items])=><article key={title}><img src={'/images/exoe/'+icon} alt=""/><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Who Is a Good <span>Candidate?</span></h2>
        <p>EXOE is for anyone who wants the skin to regenerate with less recovery time. It is non-invasive, safe for all skin types, and can be used alone or with other aesthetic procedures.</p>
      </div>
      <div className="ex-fit-row">
        <ul className="fl-checks">{ideal.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/exoe/fit.webp" alt="Candidate for EXOE skin revitalization"/>
      </div>
      <div className="ex-avoid-wrap">
        <h3 className="ex-sub center">Who should avoid EXOE?</h3>
        <p className="lp-lead">It is safe for most people. Skip it for now if any of these apply.</p>
        <ul className="ex-avoid">{avoid.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="lp-panel alt" id="compare">
      <h2>EXOE vs. Other <span>Treatments</span></h2>
      <p className="lp-lead">Skin rejuvenation has many options. EXOE is a plant-based therapy aimed at repair and hydration without the downtime of more aggressive treatments.</p>
      <div className="ex-compare">{compare.map(([title,how,pros,cons])=><article key={title}><h3>{title}</h3><p>{how}</p><h4>Pros</h4><ul>{pros.map(item=><li key={item}>{item}</li>)}</ul><h4>Cons</h4><ul>{cons.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
      <div className="ex-why-block">
        <h3 className="ex-sub center">Why choose EXOE?</h3>
        <p className="lp-lead">Patients choose it when they want repair and glow without a blood draw, injections, or days of downtime.</p>
        <ol className="ex-choose">{why.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        <p className="ex-why-note">At Laser Skin &amp; Wellness Center, we recommend EXOE in Chicago, IL for patients who want a gentle way to rejuvenate skin without surgery or a long recovery.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="process">
      <h2>What to <span>Expect</span></h2>
      <p className="lp-lead">EXOE is a quick, comfortable treatment. Used alone or with another procedure, the visit is meant to feel straightforward.</p>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-cost ex-cost" id="cost">
      <div>
        <h2>EXOE Cost in Chicago, IL</h2>
        <p>EXOE in Chicago typically ranges from <strong>$300 to $400</strong> per session. If microneedling or laser therapy is added, the visit is usually <strong>$300 to $600</strong>.</p>
        <p>It is a premium treatment because it can improve the result of the procedure it is paired with and shorten recovery.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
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

    <section className="lp-panel alt" id="results">
      <h2>How Soon Will I <span>See Results?</span></h2>
      <p className="lp-lead">Texture, hydration, and radiance often improve within a few days. The full change depends on your skin, your goals, and whether EXOE is used alone or with another procedure.</p>
      <div className="ex-time">{timeline.map(([title,items])=><article key={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
      <p className="lp-lead ex-after">Many people notice a change after one session. A series of 3 to 5 treatments, spaced 4 to 6 weeks apart, is often recommended. Results keep building, and EXOE can make microneedling, RF, and laser resurfacing more effective.</p>
    </section>

    <section className="fl-split ex-media" id="book">
      <div>
        <h2>Book EXOE at <span>Laser Skin &amp; Wellness Center</span></h2>
        <p>Healthier, more youthful skin does not have to mean downtime. EXOE in Chicago, IL can brighten your glow, speed healing after a procedure, or soften signs of aging.</p>
        <p>The team builds the plan around your skin, not a template, in a clinic focused on non-surgical treatments. Scheduling is flexible, and the plan is set with you.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/exoe/doctor.webp" alt="Provider at Laser Skin and Wellness Center"/>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>
  </SiteFrame>;
}
