'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Are Cheek Fillers?'],
  ['#types','Types of Cheek Fillers'],
  ['#prep','Preparing for Your\nCheek Filler Appointment'],
  ['#procedure','The Cheek Filler Procedure'],
  ['#recovery','Aftercare and Recovery'],
  ['#results','Cheek Filler Results'],
  ['#fit','Am I a Good Candidate?'],
  ['#benefits','Benefits of Facial\nFiller Treatment'],
  ['#cost','Cost of Cheek Fillers\nin Chicago'],
  ['#different','What Makes Our Cheek Fillers\nDifferent From Others?']
];
const types:[string,string][]=[
  ['Hyaluronic Acid Fillers','Hyaluronic acid (HA) is a naturally occurring substance that retains moisture and adds volume. Popular HA fillers for the cheeks include Juvéderm Voluma and Restylane Lyft. They are favored for a smooth feel, predictable results, and the option to dissolve them if needed. Voluma lifts and contours. Lyft adds structure with a soft finish. Results typically last 12 to 18 months.'],
  ['Calcium Hydroxylapatite (CaHA) Fillers','Radiesse is the best-known filler in this group. Tiny calcium microspheres in a gel add volume right away and stimulate collagen over time. It is firmer than hyaluronic acid, so it suits patients who need more structure in the cheeks. Results can last 12 to 24 months.'],
  ['Other Formulations','Sculptra Aesthetic uses poly-L-lactic acid to build collagen gradually. It is not an instant plumping filler. It is a fit when you want longer-term volume and a subtle change. Dr. Parikh will look at your skin, your goals, and how soon you want to see a change before choosing a product.']
];
const steps=[
  ['Numbing','A topical numbing cream or local anesthetic may be applied for comfort. Many fillers also contain lidocaine.'],
  ['Marking','Dr. Parikh marks the injection points so the treatment stays symmetrical and safe.'],
  ['Injection','The chosen filler is placed into targeted areas of the cheek with a small needle or cannula.'],
  ['Sculpting','The filler is gently massaged and shaped for a natural, balanced look.'],
  ['Assessment','The result is checked right away, and small adjustments are made if they are needed.']
];
const days=[
  ['Day 1','Swelling, bruising, and tenderness may peak within the first 24 hours.'],
  ['Days 2–5','Most symptoms fade. Gentle makeup can cover minor discoloration.'],
  ['Day 7','Your cheeks should look and feel natural, and the early symptoms have settled.']
];
const tips=[
  'Avoid strenuous exercise and excessive heat for 24 hours',
  'Sleep on your back with your head elevated the first night',
  'Do not massage or rub the treated area',
  'Follow the aftercare instructions from your provider'
];
const signs=[
  'Flattening or sagging of the cheeks',
  'Deepening smile lines or nasolabial folds',
  'A hollow or tired look in the midface'
];
const faqs=[
  {q:'How soon will I see results after cheek filler treatment?',a:'Results are typically visible immediately after injection, with the final look becoming clearer as swelling subsides over the next few days.'},
  {q:'How long does the cheek filler procedure take?',a:'The procedure usually takes 30 minutes or less, so it is easy to schedule on a lunch break or a busy day.'},
  {q:'Can I wear makeup after getting cheek fillers?',a:'You can usually wear makeup within 24 hours. Be gentle and avoid pressing the treated areas so the filler can settle.'},
  {q:'Can dermal fillers address other parts of the face besides the cheeks?',a:'Yes. Fillers are also used in the lips, around the mouth (including marionette lines), and in other areas where volume has been lost. The goal is a natural change that still looks like you.'},
  {q:'Are dermal fillers a safe treatment?',a:'They are widely regarded as safe when an experienced provider places them. A topical anesthetic is usually applied first. Side effects are generally mild, such as swelling. Severe allergic reactions are rare with modern fillers.'},
  {q:'Is it better to choose hyaluronic acid or calcium hydroxyapatite?',a:'It depends on your goals. Hyaluronic acid is soft and flexible, and it can be dissolved. Calcium hydroxyapatite adds more structure and stimulates collagen. Dr. Parikh will recommend one after looking at your face and the change you want.'},
  {q:'Should I choose dermal fillers or facelift surgery?',a:'Fillers suit people who want a subtle change with little downtime. A facelift is surgery for more advanced sagging and a longer-lasting result. Come in without makeup so the team can assess your skin and recommend the better path.'}
];

export default function CheekFillers(){
  const [faq,setFaq]=useState(0);
  const [type,setType]=useState(-1);
  const accordion=(items:[string,string][],open:number,set:(n:number)=>void)=><div className="fl-acc">{items.map(([title,body],i)=>{
    const on=open===i;
    return <article key={title} className={on?'on':''}>
      <button type="button" onClick={()=>set(on?-1:i)} aria-expanded={on}>
        <span>{title}</span>
        <i aria-hidden="true">{on?<ChevronUp size={14} strokeWidth={2.5}/>:<ChevronRight size={14} strokeWidth={2.5}/>}</i>
      </button>
      {on&&<p>{body}</p>}
    </article>;
  })}</div>;
  return <SiteFrame>
    <section className="fl-hero ck-hero">
      <div>
        <h1>Cheek Fillers in<br/>Chicago, IL</h1>
        <p>Aging, genetics, and lifestyle can thin the midface and make you look more tired than you feel. Dr. Shermi Parikh and the team at Laser Skin and Wellness Center specialize in cheek enhancement that restores volume safely and comfortably.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split" id="what">
      <img src="/images/cheeks/about.webp" alt="Cheek filler treatment"/>
      <div>
        <h2>What Are <span>Cheek Fillers?</span></h2>
        <p>Cheek fillers are injectable treatments that add volume, contour, and lift to the midface. They restore a youthful structure, soften shadows, and create cheekbones that still look like yours.</p>
        <p>Most are biocompatible gels, often hyaluronic acid, placed beneath the skin or deeper in the cheek for support. As the filler settles, it plumps the area right away and can encourage collagen for a longer result.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="types">
      <h2>Types of <span>Cheek Fillers</span></h2>
      <p className="lp-lead">Our FDA-approved fillers are chosen to restore volume and definition. Each one feels and lasts a little differently. Dr. Parikh will match the product to your facial structure and the look you want.</p>
      {accordion(types,type,setType)}
    </section>

    <section className="lp-panel" id="gallery">
      <h2>Visit Our <span>Gallery</span></h2>
      <p className="lp-lead">See before-and-after photos of cheek filler transformations.</p>
      <a className="bc-book" href={GALLERY} target="_blank" rel="noopener noreferrer">View the Gallery</a>
    </section>

    <section className="fl-split alt" id="prep">
      <img src="/images/cheeks/prep.webp" alt="Preparing for a cheek filler appointment"/>
      <div>
        <h2>Preparing for Your <span>Cheek Filler Appointment</span></h2>
        <p>Your visit starts with a consultation with Dr. Shermi Parikh. You will talk through your concerns, review your medical history, and get a detailed look at your face. She will explain the options and answer your questions.</p>
        <p>Placement is planned around your contours, where volume has been lost, and the result you want. Before the appointment you may be asked to pause blood thinners, including some medications and supplements, to lower the chance of bruising.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="procedure">
      <h2>The Cheek Filler <span>Procedure</span></h2>
      <p className="lp-lead">Most appointments use a numbing cream and take 30 to 45 minutes. Every treatment is done in the Des Plaines clinic under strict safety protocols.</p>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-recovery" id="recovery">
      <div>
        <h2><span>Aftercare</span> and Recovery</h2>
        <p>You can get back to most of your day right away. Mild swelling, bruising, or redness is common and usually fades within a few days. Most clients are back at work the next day.</p>
        <ol>{days.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <ul className="fl-checks">{tips.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
      <img src="/images/cheeks/recovery.webp" alt="Recovery after cheek fillers"/>
    </section>

    <section className="fl-split" id="results">
      <img src="/images/cheeks/results.webp" alt="Cheek filler results"/>
      <div>
        <h2>Cheek Filler <span>Results</span></h2>
        <p>Fuller, lifted cheeks are visible as soon as the appointment ends. Swelling settles over a few days and the final look comes through.</p>
        <p>Most cheek fillers last 12 to 24 months, depending on the product, your metabolism, and your routine. Touch-ups keep the result. With an experienced provider, the change stays subtle and symmetrical, without an overfilled look. Maintenance is usually every 12 to 18 months.</p>
      </div>
    </section>

    <section className="fl-split alt" id="fit">
      <div>
        <h2>Am I a Good <span>Candidate?</span></h2>
        <p>Cheek fillers suit healthy adults who want more definition or want to soften midface aging. You may benefit if you notice:</p>
        <ul className="fl-checks">{signs.map(item=><li key={item}>{item}</li>)}</ul>
        <p>The best candidate is in good health, has realistic expectations, and does not have an active skin infection or a relevant allergy. Dr. Parikh will look at your structure, skin, and goals before recommending treatment.</p>
      </div>
      <img src="/images/cheeks/benefits.webp" alt="Candidate for cheek fillers"/>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of Facial Filler Treatment</h2>
      <div className="ck-benefits">
        <article><h3>Restore Fullness</h3><p>Bring back natural cheek volume lost to aging, weight change, or genetics.</p></article>
        <article><h3>Softened Lines</h3><p>Ease nasolabial folds and under-eye hollows so the midface looks less tired.</p></article>
        <article><h3>Better Balance</h3><p>Even out uneven cheeks and refine your profile, often in a single visit, with no incisions or long recovery.</p></article>
      </div>
    </section>

    <section className="fl-cost ck-cost" id="cost">
      <div>
        <h2>Cost of Cheek Fillers in Chicago</h2>
        <p>In Chicago, cheek fillers typically range from <strong>$650 to $1,200</strong> per syringe. Most patients need 1 to 2 syringes. The total depends on your plan and the result you want.</p>
        <p>This is a cosmetic treatment and is not covered by medical insurance. Seasonal offers and bundled packages may be available, and monthly plans can be arranged through financing partners.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-split" id="different">
      <div>
        <h2>What Makes Our Cheek Fillers <span>Different From Others?</span></h2>
        <p>Laser Skin and Wellness Center is physician-led, with careful safety protocols and a focus on results that still look like you. With Dr. Shermi Parikh&apos;s experience, the visit stays comfortable and the plan is built around your face.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/cheeks/doctor.webp" alt="Dr. Shermi Parikh"/>
    </section>

    <section className="fl-why">
      <h2>Take the First Step Toward <span>Confidence</span></h2>
      <p>Ready to refresh your look and restore youthful contours? Schedule a cheek filler consultation with Dr. Shermi Parikh at Laser Skin and Wellness Center in Des Plaines. The team will walk you through every step.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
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
  </SiteFrame>;
}
