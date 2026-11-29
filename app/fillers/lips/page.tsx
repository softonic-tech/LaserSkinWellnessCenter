'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What are Lip Fillers?'],
  ['#offer','Lip Fillers We Offer'],
  ['#procedure','Lip Filler Procedure:\nStep by Step'],
  ['#recovery','Recovery after Lip\nFiller Treatment'],
  ['#fit','Ideal Candidate for Lip\nAugmentation Procedure'],
  ['#benefits','Benefits of Lip Fillers'],
  ['#cost','Lip Fillers Cost in Chicago'],
  ['#why','Why Choose Us for Lip\nFiller Treatment?']
];
const types:[string,string][]=[
  ['Hyaluronic Acid Fillers','Hyaluronic acid-based lip injections are the most popular and versatile lip enhancement option. These dermal fillers provide natural-looking volume, smooth vertical lip lines, and create a more defined lip contour. They attract moisture to the lip area, resulting in a plump, hydrated appearance that looks and feels entirely natural.'],
  ['Calcium Hydroxyapatite Fillers','Calcium hydroxyapatite lip implants offer a longer-lasting solution for lip augmentation. This unique substance not only provides immediate volume but also stimulates natural collagen production. The result is a gradual, subtle enhancement that continues to improve the lip\'s texture and fullness over time.'],
  ['Poly-l-lactic Acid Fillers','Poly-l-lactic acid lip injections are designed for patients seeking a more gradual and long-term lip enhancement approach. These biostimulatory fillers work by encouraging the body\'s natural collagen production, creating a progressive improvement in lip volume and texture. The results develop over several months, offering a more subtle and natural transformation.']
];
const steps:[string,string][]=[
  ['Consultation and Assessment','Our practitioners will discuss your custom lip augmentation goals, examine your facial structure, and recommend the most suitable lip filler treatment. During this first step, we take the time to understand your specific desires, whether you\'re seeking subtle enhancement of the upper lip or more dramatic volume. Our team will analyze your natural lip shape, symmetry, and facial proportions to develop a customized approach that delivers beautiful, natural-looking results.'],
  ['Preparation','The treatment area is thoroughly cleansed, and a topical numbing cream is applied to minimize discomfort. Most lip fillers contain lidocaine, further enhancing comfort during the procedure. Before the injections, we carefully mark the precise areas of treatment so the enhancement stays symmetrical and balanced.'],
  ['Precise Injection','Using ultra-fine needles, we strategically inject dermal fillers to address lip lines, enhance lip volume, and create balanced results. The filler is distributed evenly so the enhancement stays smooth and respects the natural contours of your lips. The injection process typically takes 15 to 30 minutes.'],
  ['Post-Procedure Care','Following the treatment, our team provides aftercare instructions to support healing and help you keep your new lip appearance. Most patients have minimal downtime and return to normal activities right after the procedure.']
];
const recovery=[
  ['Immediate Recovery (First 24-48 Hours)','Mild swelling is common and typically peaks within the first 24 to 48 hours. You may notice slight bruising and temporary tenderness around the injection sites. Cold compresses can reduce swelling, and a gentle hydrating lip balm keeps the lips moisturized. Avoid strenuous exercise, extreme temperatures, and makeup during this first stretch.'],
  ['Short-Term Recovery (3-7 Days)','The initial swelling begins to subside, revealing a more defined and natural look. Bruising starts to fade and tenderness decreases. Follow your practitioner\'s aftercare, including gentle lip care and hydration. Mild redness around the injection sites should also start to resolve.'],
  ['Long-Term Results (1-2 Weeks)','By one to two weeks, most patients see the final result. The filler has settled into a smooth, natural enhancement. Any residual swelling or minor unevenness typically resolves. Results can last 6 to 12 months, depending on the filler and your metabolism.']
];
const benefits=[
  ['b1.png','Psychological Benefits','Lip fillers can lift self-confidence and self-esteem. Many patients feel more comfortable and expressive in social settings, and a lip look that matches how they want to present themselves can feel genuinely empowering.'],
  ['b2.png','Physical Benefits','The change is immediate and still subtle: more volume, better symmetry, and softer vertical lip lines. The lips look hydrated and refreshed without appearing overdone.'],
  ['b3.png','Practical Advantages','The treatment is minimally invasive, usually finished in 30 to 60 minutes, and shaped around your own preferences. Most people get back to their day with very little recovery time.']
];
const faqs=[
  {q:'How long do lip fillers last?',a:'Duration depends on the filler used. Hyaluronic acid fillers generally last around 6 to 12 months, while calcium hydroxylapatite and poly-L-lactic acid options can offer longer, more gradual results.'},
  {q:'Will lip fillers look natural?',a:'Yes. Our approach is centered on natural, balanced results tailored to your unique lip shape and facial structure, avoiding an overdone look.'},
  {q:'Is the procedure painful?',a:'Lip filler is minimally invasive and generally well tolerated, with the full appointment typically taking 30 to 60 minutes.'},
  {q:'How much swelling should I expect?',a:'Some swelling and mild bruising is normal in the first 24-48 hours, gradually improving over 3-7 days, with final results visible within 1-2 weeks.'},
  {q:'How often are touch-ups needed?',a:'This depends on the filler type and your individual metabolism, but most patients schedule touch-ups every 6 to 12 months to maintain their desired fullness.'}
];

export default function LipFillers(){
  const [faq,setFaq]=useState(0);
  const [type,setType]=useState(-1);
  const [step,setStep]=useState(-1);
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
    <section className="fl-hero lp-hero">
      <div>
        <h1>Lip Fillers in<br/>Chicago, IL</h1>
        <p>Located in the heart of Chicago, Laser Skin and Wellness Center is your premier destination for sophisticated and natural-looking lip enhancement. Our expert team understands that beautiful fuller lips are about more than just volume — they&apos;re about creating harmony, balance, and a youthful appearance. Modern techniques offer subtle yet impactful improvements that can help you feel more confident and self-assured.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split" id="what">
      <img src="/images/lips/about.webp" alt="Lip filler treatment"/>
      <div>
        <h2>What are <span>Lip Fillers?</span></h2>
        <p>Lip augmentation is a cosmetic procedure designed to enhance the shape, fullness, and symmetry of your upper and lower lips using carefully selected dermal fillers. At Laser Skin and Wellness Center, we specialize in advanced lip enhancement with three primary injectables: Hyaluronic Acid, Calcium Hydroxyapatite, and Poly-l-lactic Acid.</p>
        <p>These non-surgical injections offer a temporary yet transformative option for thin lips or age-related volume loss. By placing filler with care, our practitioners can create a subtle or more noticeable enhancement that still looks natural and complements your features.</p>
      </div>
    </section>

    <section className="lp-panel" id="offer">
      <h2>Lip Fillers <span>We Offer</span></h2>
      {accordion(types,type,setType)}
    </section>

    <section className="lp-panel alt" id="procedure">
      <h2>Lip Filler Procedure: <span>Step by Step</span></h2>
      {accordion(steps,step,setStep)}
    </section>

    <section className="fl-recovery" id="recovery">
      <div>
        <h2><span>Recovery</span> after Lip Filler Treatment</h2>
        <p>Most patients can expect minimal downtime. Here is how healing usually unfolds:</p>
        <ol>{recovery.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/lips/recovery.webp" alt="After a lip filler treatment"/>
    </section>

    <section className="fl-split" id="fit">
      <img src="/images/lips/candidate.webp" alt="Ideal candidate for lip augmentation"/>
      <div>
        <h2><span>Ideal Candidate</span> for Lip Augmentation</h2>
        <article className="lp-note">
          <h3>Physical Characteristics</h3>
          <p>Ideal candidates often want fuller lips, have naturally thin lips, or want to soften visible lip lines and uneven volume. Most patients are in their mid-20s to early 60s, though every face is assessed individually. Thin or uneven lips often see the most satisfying change from carefully placed filler.</p>
        </article>
        <article className="lp-note">
          <h3>Health and Medical Considerations</h3>
          <p>Good overall health matters. Patients should:</p>
          <ul>
            <li>Have no active oral infections or cold sores</li>
            <li>Be free from autoimmune disorders that might complicate healing</li>
            <li>Not be pregnant or breastfeeding</li>
            <li>Have no history of severe allergic reactions</li>
            <li>Be non-smokers, or willing to pause smoking before and after treatment</li>
          </ul>
        </article>
        <article className="lp-note">
          <h3>Psychological Readiness</h3>
          <p>The best candidates want enhancement, not a completely different face. They are looking for a subtle, natural improvement that fits their features, and they are choosing treatment for themselves.</p>
        </article>
      </div>
    </section>

    <section className="fl-benefits" id="benefits">
      <h2><span>Benefits</span> of Lip Fillers</h2>
      <div>{benefits.map(([icon,title,body])=><article key={title}><img src={'/images/lips/'+icon} alt=""/><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="fl-cost lp-cost" id="cost">
      <div>
        <h2>Lip Fillers Cost in Chicago, IL</h2>
        <p>Lip fillers in Chicago typically range from <strong>$600 to $1,200</strong> per treatment. Hyaluronic acid fillers such as Juvederm are usually $600 to $800. Calcium hydroxyapatite fillers such as Radiesse are about $750 to $1,000. Poly-l-lactic acid fillers such as Sculptra are about $900 to $1,200.</p>
        <p>The final price depends on how much filler you need, how detailed the plan is, and the look you want. We offer complimentary consultations with clear pricing before you decide.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-why" id="why">
      <h2>Why Choose Us for <span>Lip Filler Treatment?</span></h2>
      <p>At Laser Skin and Wellness Center, lip filler is planned around your face, not a template. Our team uses advanced non-surgical techniques aimed at natural, balanced results. Treatment starts with a real consultation and continues through careful placement and follow-up, so you feel supported the whole way. We look at your lip shape, your features, and the result you actually want, then build a plan that looks refined and like you.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-surgical treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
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
