'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Is Chin Filler?'],
  ['#types','Types of Dermal Fillers We Use'],
  ['#plan','Your Customized Treatment Plan'],
  ['#procedure','Chin Filler Procedure'],
  ['#recovery','Aftercare Tips'],
  ['#addons','Add-On Procedures'],
  ['#fit','Good Candidates for Chin Fillers'],
  ['#benefits','Benefits of Chin Fillers'],
  ['#cost','Cost of Chin Filler\nin Chicago, IL']
];
const types:[string,string][]=[
  ['Hyaluronic Acid Fillers','Juvéderm Voluma and Restylane Lyft are common choices for the chin. They draw moisture into the skin for a smooth contour, and because hyaluronic acid already exists in the body they are well tolerated. Results show right away and can be adjusted or dissolved if needed.'],
  ['Calcium Hydroxylapatite (CaHA) Fillers','Radiesse holds microscopic particles in a gel, so it builds structure in the chin and also prompts collagen. The lift is there at the visit, and firmness keeps improving over the following weeks.'],
  ['Poly-L-Lactic Acid (PLLA) Fillers','Sculptra Aesthetic does not add instant volume. It asks the skin to rebuild its own support, so the change shows up gradually and tends to last longer. It suits people who want a slow, subtle improvement.']
];
const steps=[
  ['Preparation','The chin is cleansed, the plan is reviewed, and the injector may mark where the filler should sit.'],
  ['Numbing','A local anesthetic numbs the area. Many fillers also contain lidocaine, so the injections stay comfortable.'],
  ['Injection','Filler is placed with a fine needle or cannula. Depth and amount follow the projection and shape you want.'],
  ['Shaping','The area is gently massaged, checked from more than one angle, and adjusted if it needs it. Photos may be taken for your record.']
];
const tips=[
  ['Hands off','Do not touch or press the chin for at least 24 hours.'],
  ['Skip heat and workouts','Avoid intense exercise and heat, including saunas, for the first day.'],
  ['Cold compress','Use a cold compress if mild swelling needs calming.'],
  ['Stay upright','Do not lie face down for several hours after treatment.'],
  ['Same-day routine','Most people return to their day, then follow the written instructions.'],
  ['Follow up','Book a visit if a small touch-up would finish the result.']
];
const addons:[string,string,string][]=[
  ['Lip Fillers','Adds fullness and shape so the mouth agrees with a stronger chin.','/fillers/lips'],
  ['Jawline Fillers','Defines the jaw so the chin and jaw read as one lower face.','/fillers/jawline'],
  ['Cheek Fillers','Restores midface volume and softens the folds beside the nose.','/fillers/cheeks'],
  ['Botox','Can slim the masseter and soften lines on the forehead, eyes, and mouth.','/botox'],
  ['Laser Genesis','Improves tone and texture so the skin around the new contour looks smoother.','/laser-genesis']
];
const fit=[
  'A receding chin',
  'A more defined or square chin',
  'A stronger, more masculine profile',
  'Volume the chin has lost with age',
  'A small change without surgery'
];
const benefits=[
  ['A Defined Jawline','More projection and a cleaner line along the lower face.'],
  ['Better Balance','Brings the chin into proportion with the nose and the rest of the profile.'],
  ['A Softer Double Chin','Extends the chin line so the area under the jaw looks less full.'],
  ['No Surgery','No incisions and little downtime. Most people are back to their day the same afternoon.']
];
const faqs=[
  {q:'Are facial fillers safe?',a:'Yes, when a qualified provider places them. The materials are biocompatible, and side effects are usually mild and short-lived.'},
  {q:'How long do chin fillers last?',a:'Most last 12 to 18 months, depending on the product, your metabolism, and your routine. Touch-ups keep the look.'},
  {q:'Does the chin filler procedure hurt?',a:'Most people feel only a little discomfort. The chin is numbed first, and many fillers include lidocaine.'},
  {q:'How much does chin filler cost?',a:'In Chicago it typically ranges from $600 to $1,200 per session, depending on the filler and how much is used.'},
  {q:'Can chin filler be combined with jawline or cheek fillers?',a:'Yes. It is often paired with jawline, cheek, or lip filler, and sometimes Botox, so the whole face stays in balance.'}
];

export default function ChinFiller(){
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
    <section className="fl-hero cn-hero">
      <div>
        <h1>Chin Filler in<br/>Chicago, IL</h1>
        <p>A recessed chin can make the jaw look softer and the profile feel out of balance. Chin filler is a nonsurgical way to add projection, restore volume, and refine the lower face, with little downtime. At Laser Skin and Wellness Center the plan is built around your own structure.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split" id="what">
      <img src="/images/chin/about.webp" alt="Chin filler treatment"/>
      <div>
        <h2>What Is <span>Chin Filler?</span></h2>
        <p>Chin filler uses injectable gels to shape the chin and improve how far it projects. It is a common way to bring the lower face back into balance.</p>
        <p>Filler is placed under the skin to contour the chin and replace volume lost to age or weight change. Most visits take 15 to 30 minutes.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="types">
      <h2>Types of Dermal <span>Fillers We Use</span></h2>
      {accordion(types,type,setType)}
    </section>

    <section className="lp-panel" id="gallery">
      <h2>Visit Our <span>Gallery</span></h2>
      <p className="lp-lead">See before-and-after photos of chin filler transformations.</p>
      <a className="bc-book" href={GALLERY} target="_blank" rel="noopener noreferrer">View the Gallery</a>
    </section>

    <section className="fl-split alt" id="plan">
      <img src="/images/chin/plan.webp" alt="Chin filler consultation"/>
      <div>
        <h2>Your Customized <span>Treatment Plan</span></h2>
        <p>The visit starts with a consultation. The team looks at your structure, talks through the result you want, and chooses the filler that fits. Medical history, including blood thinners, is reviewed so the treatment stays safe.</p>
        <p>You will also hear what to expect before, during, and after. The aim is a change you can see that still looks like you.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="procedure">
      <h2>Chin Filler <span>Procedure</span></h2>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-recovery" id="recovery">
      <div>
        <h2><span>Aftercare</span> Tips</h2>
        <p>The treatment is minimally invasive. These steps keep swelling down and help the filler settle.</p>
        <ol>{tips.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
      </div>
      <img src="/images/chin/recovery.webp" alt="After chin filler treatment"/>
    </section>

    <section className="lp-panel alt" id="addons">
      <h2>Add-On <span>Procedures</span></h2>
      <p className="lp-lead">Chin filler is often paired with another treatment so the whole face stays in proportion.</p>
      <div className="ck-benefits cn-addons">{addons.map(([title,body,href])=><a key={title} href={href} {...(href.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})}><h3>{title}</h3><p>{body}</p></a>)}</div>
    </section>

    <section className="fl-split alt" id="fit">
      <div>
        <h2>Good Candidates for <span>Chin Fillers</span></h2>
        <p>Chin filler suits healthy adults who want a more balanced lower face and have a realistic idea of what filler can do. It is often a fit if you want:</p>
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
      <img src="/images/chin/candidate.webp" alt="Candidate for chin filler"/>
    </section>

    <section className="fl-why">
      <h2>Want a More <span>Balanced Profile?</span></h2>
      <p>Schedule a chin filler consultation and see how a small amount of volume can sharpen the lower face.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of Chin Fillers</h2>
      <div className="ck-benefits">{benefits.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="fl-cost cn-cost" id="cost">
      <div>
        <h2>Cost of Chin Filler in Chicago, IL</h2>
        <p>Chin filler in Chicago typically ranges from <strong>$600 to $1,200</strong> per session. The price depends on the filler, how much is used, and whether it is combined with jawline or cheek filler.</p>
        <p>A consultation is the way to get a quote for your face. Filler is generally less than surgery, and touch-ups keep the result.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-split" id="experience">
      <div>
        <h2>Experience Non-Surgical <span>Chin Augmentation</span></h2>
        <p>This is a short visit that sculpts the chin and asks very little recovery. The plan is personal, so the result fits your features rather than a template.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/chin/doctor.webp" alt="Provider at Laser Skin and Wellness Center"/>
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
