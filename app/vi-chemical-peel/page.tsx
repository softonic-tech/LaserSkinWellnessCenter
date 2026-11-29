'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Is a VI Peel?'],
  ['#types','Types of VI Peel'],
  ['#procedure','VI Peel Procedure'],
  ['#recovery','Recovery & Aftercare'],
  ['#fit','Candidates for VI Peel'],
  ['#benefits','Benefits of VI Peel'],
  ['#cost','Cost of VI Peel\nin Chicago'],
  ['#glow','Achieve Glowing Skin']
];
const types=[
  ['VI Peel Original','Made for sensitive skin and a common first peel. It also suits people who are noticing early signs of aging and want a simple place to start.'],
  ['VI Peel Advanced','A stronger blend for resilient skin that is harder for a peel to penetrate. Chosen when deeper exfoliation is needed.'],
  ['VI Peel Purify','Targets extra oil and is often selected for breakout-prone skin. Its balanced formula is also used on Middle Eastern and Hispanic skin.'],
  ['VI Peel Body','Applied to larger areas to exfoliate thicker skin and smooth texture, including spots with uneven tone or roughness.'],
  ['VI Peel Precision + Peptides','Designed for all Fitzpatrick skin types. A concentrated blend for stubborn pigmentation and more noticeable discoloration.']
];
const steps:[string,string][]=[
  ['Skin Preparation','The skin is cleansed so oils, makeup, and debris are gone. A numbing cream can be used, though most people tolerate the peel without it. A clean surface lets the solution absorb evenly.'],
  ['Application of the Peel','The provider applies the VI Peel in two layers, letting the first settle before the second. A mild tingle is common and usually fades as the solution dries.'],
  ['Treatment Phase','The solution stays on the skin for 4 to 6 hours. During that time the ingredients break down the outer layer in a controlled way.'],
  ['Post-Application Instructions','You leave with directions for when to wash the peel off and which products to use. That supports the peel and sets up the shedding that follows.']
];
const aftercare:[string,string][]=[
  ['Moisturize','Keep the skin moisturized so the peel stays comfortable while it heals.'],
  ['Follow the plan','Wash the peel off when instructed and use the recommended products so the skin sheds evenly.'],
  ['Sun protection','Limit sun exposure and wear a broad-spectrum sunscreen whenever you are outside.'],
  ['Gentle products','Skip irritating products until peeling is finished. Flaking is the renewal, not a setback.']
];
const fit=[
  'Uneven skin tone or general discoloration',
  'Active acne or breakout-prone skin',
  'Early aging and a dull surface',
  'Dark spots or sun damage',
  'Rough patches that leave the skin uneven'
];
const benefits=[
  'Supports collagen for firmer-looking skin over time',
  'Softens the look of age spots for a more even tone',
  'Helps reduce the look of enlarged pores',
  'Lifts dull, dead cells for a clearer surface',
  'Improves the look of acne scarring as skin renews',
  'Smooths overall texture',
  'Softens fine lines and wrinkles with steady exfoliation'
];
const faqs=[
  {q:'Are chemical peel treatments safe?',a:'Yes, when a licensed professional performs them. The VI Peel is a blend of acids and antioxidants that brighten tone and address pigmentation without undue irritation.'},
  {q:'Does VI Peel improve skin tone and texture?',a:'Yes. This medium-depth peel speeds cell turnover, which smooths rough patches and evens texture. It can also fade post-inflammatory hyperpigmentation and soften signs of aging.'},
  {q:'Can I combine VI Peel with other treatments?',a:'Often, yes. Paired with complementary treatments, it can help products and procedures work more effectively. The plan is coordinated so the combination stays safe.'},
  {q:'Do you offer free consultations?',a:'The consultation fee is applied toward the price of your VI Peel. The visit is used to build a plan around your skin, so that cost goes toward the treatment.'},
  {q:'How much does a VI Peel cost?',a:'A VI Peel in Chicago typically ranges from $250 to $450 per session, depending on the formulation.'},
  {q:'What should I expect during peel recovery?',a:'The skin peels and flakes as it renews. Keep it moisturized, follow the wash-off instructions, avoid direct sun, wear sunscreen, and use gentle products until peeling is done.'}
];

export default function ViPeel(){
  const [type,setType]=useState(0);
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero vi-hero">
      <div>
        <h1>VI Chemical Peel<br/>in Chicago, IL</h1>
        <p>A VI Peel helps when uneven tone, stubborn acne, dull texture, early aging, or lingering pigmentation starts to show. This medical-grade peel refreshes the skin at once, with brighter, smoother results and minimal downtime.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split vi-media" id="what">
      <img src="/images/vi/about.webp" alt="What a VI Chemical Peel looks like"/>
      <div>
        <h2>What Is a <span>VI Peel?</span></h2>
        <p>A VI Peel is a medical-grade solution that combines salicylic acid, trichloroacetic acid, and other ingredients to lift the outer layer of skin. The provider applies it in the office.</p>
        <p>The blend includes acids and antioxidants, including vitamin C, for controlled exfoliation that refreshes the surface in a predictable way.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="types">
      <h2>Types of <span>VI Peel</span></h2>
      <div className="fl-acc">{types.map(([title,body],i)=>{
        const on=type===i;
        return <article key={title}>
          <button type="button" onClick={()=>setType(on?-1:i)} aria-expanded={on}>
            <span>{title}</span>
            <i aria-hidden="true">{on?<ChevronUp size={16}/>:<ChevronRight size={16}/>}</i>
          </button>
          {on&&<p>{body}</p>}
        </article>;
      })}</div>
      <p className="lp-lead vi-gallery">See VI Peel results in the <a href={GALLERY} target="_blank" rel="noopener noreferrer">before-and-after gallery</a>.</p>
    </section>

    <section className="lp-panel" id="procedure">
      <h2>VI Peel <span>Procedure</span></h2>
      <p className="lp-lead">The visit itself is short. The solution then stays on the skin for 4 to 6 hours after you leave.</p>
      <div className="vi-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <img src="/images/vi/procedure.webp" alt="VI Peel applied in the office"/>
      </div>
    </section>

    <section className="lp-panel alt" id="recovery">
      <h2><span>Recovery</span> &amp; Aftercare</h2>
      <p className="lp-lead">Peeling and flaking are how the skin renews. Shedding usually unfolds over the next several days. Keep the routine simple until it finishes.</p>
      <ol className="ck-steps">{aftercare.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Candidates for <span>VI Peel</span></h2>
        <p>It is chosen for uneven tone, active acne, aging skin, and discoloration, and it suits a wide range of ages. People also use it for dark spots, sun damage, and rough patches.</p>
      </div>
      <div className="ex-fit-row vi-fit">
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/vi/fit.webp" alt="Candidate for a VI Peel"/>
      </div>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of VI Peel</h2>
      <ul className="vi-perks">{benefits.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="fl-cost vi-cost" id="cost">
      <div>
        <h2>Cost of VI Peel in Chicago, IL</h2>
        <p>A VI Peel in Chicago typically ranges from <strong>$250 to $450</strong> per session. Price depends on the formulation and how many sessions the plan includes.</p>
        <p>Your provider gives a firm quote at the consultation, after looking at your skin and the result you want.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-split vi-media" id="glow">
      <div>
        <h2>Achieve Glowing Skin <span>with VI Peel</span></h2>
        <p>VI Peel supports cell turnover and lifts the dull outer layer. Texture looks smoother, tone looks more even, and collagen stimulation helps the skin look younger.</p>
        <p>With consistent care, the complexion looks refreshed and healthy. Chicago patients can book a consultation and start with a plan built around their skin.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/vi/glow.webp" alt="Glowing skin after a VI Peel"/>
    </section>

    <section className="fl-faq faqs">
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
      <h2>Address Your Skin <span>Concerns Today</span></h2>
      <p>Schedule a VI chemical peel consultation at Laser Skin &amp; Wellness Center and take the first step toward more radiant skin. The team can help with uneven tone, acne, and signs of aging.</p>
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
