'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Are Jawline Fillers?'],
  ['#types','Types of Jawline Fillers'],
  ['#consult','Initial Consultation'],
  ['#procedure','Jawline Filler Procedure'],
  ['#botox','Add-On Procedure: Botox'],
  ['#recovery','Recovery & Aftercare Tips'],
  ['#fit','Good Candidates for\nJawline Treatments'],
  ['#benefits','Benefits of Jawline Fillers'],
  ['#cost','Cost of Jawline Fillers\nin Chicago, IL'],
  ['#different','What Makes Our Treatments\nDifferent From Others?']
];
const types:[string,string][]=[
  ['Hyaluronic Acid (HA)','Hyaluronic acid fillers are a common choice because they feel smooth and can be adjusted or dissolved later. Juvéderm Voluma and Restylane Lyft are often used along the jaw and chin to add volume and a cleaner line. They draw water into the area for a subtle lift. Because they are temporary, the plan can be refined over time.'],
  ['Calcium Hydroxylapatite (CaHA)','Radiesse is a CaHA filler that adds volume right away and encourages collagen. It is thicker than hyaluronic acid, so it can create a sharper jawline. Results usually last longer than HA fillers and can be shaped to the face in front of us.'],
  ['Poly-L-Lactic Acid (PLLA)','Sculptra Aesthetic does not plump instantly. It asks the body to rebuild collagen, so the jawline fills in over several weeks. That slower change suits people who want a long-term structural improvement. It is usually done as a series.']
];
const steps=[
  ['Skin Preparation','The skin is cleansed so makeup, oil, and bacteria are out of the way. A numbing cream is often applied along the jawline.'],
  ['Marking the Injection Sites','The provider checks symmetry and marks the points so the filler lands where it should.'],
  ['Filler Injection','A fine needle or cannula places the filler along the jaw. The area may be massaged so the product sits evenly. This usually takes 30 to 45 minutes.'],
  ['Final Assessment','The result is reviewed, small adjustments are made if needed, the marks are cleaned off, and you leave with aftercare instructions.']
];
const tips=[
  ['Stay upright','Avoid lying face down for several hours after treatment.'],
  ['Hands off','Do not touch or massage the treated area for at least 24 hours.'],
  ['Cold compress','Apply a cold compress if you need to calm swelling.'],
  ['Skip the workout','Hold intense exercise for the first 24 to 48 hours.'],
  ['Follow up','Come back as recommended so the result can be checked.']
];
const fit=[
  'Men and women who want a more defined jawline',
  'People with a weak chin',
  'Those with early jowls or mild skin laxity',
  'Anyone bothered by the look of a double chin',
  'Patients who want to refine feminine or masculine features',
  'People with realistic expectations about a subtle, nonsurgical change'
];
const benefits=[
  ['Sharper Features','Enhances the definition of the lower face.'],
  ['Restored Volume','Puts volume back along the jaw where it has thinned.'],
  ['A Balanced Profile','Creates a more even line from chin to jaw.'],
  ['Chin and Jaw Together','Improves the contour where the chin meets the jaw.'],
  ['A Younger Look','Softens the tired, less defined look that comes with age.'],
  ['No Surgery','Sculpts the jaw in the office, shaped to your face.']
];
const faqs=[
  {q:'What are the advantages of facial fillers compared to plastic surgery?',a:'Fillers sculpt the face without surgery, with less downtime and fewer risks than an operation.'},
  {q:'Can I combine jawline fillers with neck contouring?',a:'Yes. Jawline filler can be paired with neck contouring so the lower face and neck look like one plan.'},
  {q:'How long will my more defined jawline last?',a:'Most results last 9 to 18 months, depending on the filler and your metabolism.'},
  {q:'Are dermal fillers safe?',a:'When an experienced provider places them, dermal fillers are generally safe and well tolerated, with mild side effects.'},
  {q:'How much do jawline fillers cost?',a:'In Chicago they typically range from $700 to $1,500 per session, depending on the filler and how much is used.'},
  {q:'Is there any downtime after jawline filler treatment?',a:'Downtime is minimal. Most people return to normal activities the same day, with only mild swelling or tenderness.'}
];

export default function JawlineFillers(){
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
    <section className="fl-hero jw-hero">
      <div>
        <h1>Jawline Fillers in<br/>Chicago, IL</h1>
        <p>Jawline fillers are part of a fuller approach to facial contouring. We look at how the midface and the lower face work together, then shape a plan around your features, how you are aging, and where volume has shifted. The goal is a natural line that still belongs to your face.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split" id="what">
      <img src="/images/jaw/about.webp" alt="Jawline filler treatment"/>
      <div>
        <h2>What Are <span>Jawline Fillers?</span></h2>
        <p>Jawline fillers are injectables that define the lower face. They are usually hyaluronic acid or a similar gel placed under the skin along the jaw and chin.</p>
        <p>The visit is in the office and usually takes less than an hour. How sharp the result looks depends on your bone structure and which filler is used.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="types">
      <h2>Types of <span>Jawline Fillers</span></h2>
      {accordion(types,type,setType)}
    </section>

    <section className="lp-panel" id="gallery">
      <h2>Visit Our <span>Gallery</span></h2>
      <p className="lp-lead">See before-and-after photos of jawline filler transformations.</p>
      <a className="bc-book" href={GALLERY} target="_blank" rel="noopener noreferrer">View the Gallery</a>
    </section>

    <section className="fl-split alt" id="consult">
      <img src="/images/jaw/consult.webp" alt="Jawline filler consultation"/>
      <div>
        <h2>Initial <span>Consultation</span></h2>
        <p>Preparation starts with a consultation. The provider studies your facial anatomy, talks through the look you want, and builds a plan. Medical history, including blood thinners, is reviewed so bruising stays low.</p>
        <p>You will usually be asked to skip alcohol and supplements or medicines that increase bleeding. Photos may be taken before treatment so you can compare later.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="procedure">
      <h2>Jawline Filler <span>Procedure</span></h2>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-split" id="botox">
      <img src="/images/jaw/botox.webp" alt="Botox as an add-on to jawline fillers"/>
      <div>
        <h2>Add-On Procedure: <span>Botox</span></h2>
        <p>Botox can be added to relax the muscles that crease the upper face, especially the forehead. Paired with filler, it addresses both volume and movement, so the whole face looks more even. Both can be done in one visit.</p>
        <a className="bc-book" href="/botox">Learn More</a>
      </div>
    </section>

    <section className="lp-panel alt" id="recovery">
      <h2><span>Recovery</span> &amp; Aftercare Tips</h2>
      <p className="lp-lead">Most people go back to their day right away. Following these steps keeps swelling down and helps the filler settle.</p>
      <ol className="ck-steps">{tips.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-split alt" id="fit">
      <div>
        <h2>Good Candidates for <span>Jawline Treatments</span></h2>
        <p>Jawline filler is for people who want a cleaner lower face without surgery. It tends to suit:</p>
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
      <img src="/images/jaw/candidate.webp" alt="Candidate for jawline filler"/>
    </section>

    <section className="fl-why">
      <h2>Want a <span>Defined Jawline?</span></h2>
      <p>Schedule a jawline filler consultation and see how a small amount of volume can sharpen your profile.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of Jawline Fillers</h2>
      <div className="ck-benefits">{benefits.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="fl-cost jw-cost" id="cost">
      <div>
        <h2>Cost of Jawline Fillers in Chicago, IL</h2>
        <p>Jawline fillers in Chicago typically range from <strong>$700 to $1,500</strong> per session. The price depends on the filler, how much is used, and how detailed the plan is.</p>
        <p>A consultation is the best way to get a quote that matches your face and the result you want.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-split" id="different">
      <div>
        <h2>What Makes Our Treatments <span>Different From Others?</span></h2>
        <p>Jawline filler here is planned with the rest of the face in mind: midface, cheeks, nose, and jaw all affect the outline. Nurse Ariana and the team shape each visit around your goals, whether that is aging, contour, or asymmetry.</p>
        <p>When it helps, complementary options such as ultrasonic cavitation and Liquid Lipo are part of the conversation, so the jawline still agrees with the rest of you.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/jaw/doctor.webp" alt="Provider at Laser Skin and Wellness Center"/>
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
