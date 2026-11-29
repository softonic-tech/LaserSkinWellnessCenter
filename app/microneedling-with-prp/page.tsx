'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What Is Microneedling?'],
  ['#prp','Microneedling With PRP'],
  ['#differ','How It Differs From\nOther Skin Treatments'],
  ['#prep','Consultation & Preparation'],
  ['#procedure','Microneedling Procedure'],
  ['#recovery','Recovery & Aftercare'],
  ['#fit','Candidates for Microneedling'],
  ['#benefits','Benefits of Microneedling'],
  ['#cost','Cost of Microneedling\nin Chicago'],
  ['#experts','We Are Experts in Microneedling']
];
const concerns=[
  'Fine lines and wrinkles',
  'Hyperpigmentation (brown spots)',
  'Enlarged pores',
  'Stretch marks',
  'Sun damage',
  'Acne scarring',
  'Uneven skin texture'
];
const steps=[
  ['Preparation','The skin is cleaned with an antiseptic. A numbing cream may be applied. You stay reclined for the treatment.'],
  ['Microneedling','A device with fine needles, either a roller or a motorized pen, is passed over the area. The punctures start the skin’s repair response.'],
  ['Collagen and Elastin','Those micro-injuries push the skin to make more collagen and elastin, which softens lines, wrinkles, and acne scars.'],
  ['PRP (Optional)','The channels let PRP and serums sink in farther. Microneedling without PRP is still effective. With PRP, the growth factors go deeper.'],
  ['Post-Treatment Care','Skin often looks red, like a mild sunburn. Some swelling or pinpoint bleeding can happen. You leave with written aftercare.'],
  ['Repeat Sessions','Mild concerns usually take 4 to 6 sessions. Acne scars and stretch marks often need 6 to 8.']
];
const recovery=[
  ['The first hours','Redness and swelling ease within a few hours. The skin can feel warm, tight, or itchy for 24 to 48 hours. A cool compress helps.'],
  ['The first 3 days','Dryness and light peeling are common. Use a gentle cleanser and a rich moisturizer. Skip retinol, benzoyl peroxide, and acids until about day 5.'],
  ['Sun and makeup','Wear a broad-spectrum SPF 30 or higher every day. Most people return to makeup and their usual products within a week. New collagen starts to show in about a month.'],
  ['With PRP','Growth factors can speed the renewal. You may be asked to skip hard workouts for 48 hours so those factors can work. Healing is similar, and often a little faster.']
];
const fit=[
  'Mild to moderate acne scars',
  'Fine lines and wrinkles',
  'Uneven texture or enlarged pores',
  'Superficial hyperpigmentation',
  'Dull or aged-looking skin',
  'Stretch marks',
  'Small scars from injury or surgery'
];
const benefits=[
  ['b1.png','Better Absorption','Microchannels let serums and skincare travel deeper.'],
  ['b2.png','More Radiance','Wakes up dull, tired skin so it looks fresher.'],
  ['b3.png','All Skin Types','Works across a range of tones and textures.'],
  ['b4.png','Minimally Invasive','No incisions and none of the risks of surgery.']
];
const faqs=[
  {q:'How many sessions are needed?',a:'It depends on your skin and your goals. The number is set during the consultation.'},
  {q:'Is it painful?',a:'It is minimally invasive and most people tolerate it well. A numbing cream can be used for extra comfort.'},
  {q:'What is the difference between microneedling and a vampire facial?',a:'A vampire facial is microneedling plus PRP from your own blood, applied so healing and collagen building happen faster.'},
  {q:'How long is recovery?',a:'Redness and swelling usually settle within a few hours. Mild dryness or flaking can last a few days as the skin renews.'},
  {q:'What skin concerns does it treat?',a:'Fine lines, wrinkles, hyperpigmentation, enlarged pores, stretch marks, sun damage, acne scarring, and uneven texture.'}
];

export default function Microneedling(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero mn-hero">
      <div>
        <h1>Microneedling<br/>in Chicago, IL</h1>
        <p>Microneedling improves how skin looks, and adding your own platelet-rich plasma takes that further. Together they can soften fine lines, wrinkles, dark spots, large pores, stretch marks, sun damage, acne scars, and uneven texture.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split mn-media" id="what">
      <img src="/images/prp/about.webp" alt="Microneedling treatment"/>
      <div>
        <h2>What Is <span>Microneedling?</span></h2>
        <p>Also called collagen induction therapy, microneedling uses a device with fine needles to make tiny punctures in the skin. That starts the body’s repair response and raises collagen and elastin. It can help with:</p>
        <ul className="fl-checks">{concerns.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="fl-split alt mn-media" id="prp">
      <div>
        <h2>Our Advanced Technique: <span>Microneedling With PRP</span></h2>
        <p>Microneedling with PRP, sometimes called a vampire facial, uses plasma from your own blood to brighten and refresh the skin. A small sample is drawn and spun so the platelet-rich portion separates from the rest.</p>
        <p>That concentrate is applied to the face and absorbed through the channels the needles just made. The result is better texture and tone, plus more collagen over time.</p>
      </div>
      <img src="/images/prp/prp.webp" alt="Microneedling with PRP"/>
    </section>

    <section className="fl-split mn-media" id="differ">
      <img src="/images/prp/differ.webp" alt="Comparing microneedling with other treatments"/>
      <div>
        <h2>How Does Microneedling <span>Differ?</span></h2>
        <p>Chemical peels use acids to lift dead cells. Microneedling instead makes tiny punctures so collagen and elastin increase, which tends to last longer for lines, acne scars, and tone.</p>
        <p>Laser resurfacing can be more dramatic, with more downtime and more risk on darker skin. Dermabrasion sands away the outer skin and needs a longer heal. Microneedling is the gentler option, with a quicker return to normal.</p>
      </div>
    </section>

    <section className="fl-split alt mn-media" id="prep">
      <img src="/images/prp/procedure.webp" alt="Preparing for microneedling"/>
      <div>
        <h2>Consultation &amp; <span>Preparation</span></h2>
        <p>A consultation confirms the treatment fits your skin. We review medical history, including bleeding disorders, and look at the skin to choose the device, the depth, and how many visits you will need.</p>
        <p>Stop irritating products a few days before, and come in with a clean face: no makeup, sunscreen, or other topicals, so the needles can reach the skin.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="procedure">
      <h2>Microneedling <span>Procedure</span></h2>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="fl-recovery mn-recovery" id="recovery">
      <div>
        <h2><span>Recovery</span> &amp; Aftercare</h2>
        <ol>{recovery.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/prp/recovery.webp" alt="Recovery after microneedling"/>
    </section>

    <section className="fl-split mn-media" id="fit">
      <img src="/images/prp/candidate.webp" alt="Candidate for microneedling"/>
      <div>
        <h2>Candidates for <span>Microneedling</span></h2>
        <p>It helps a wide range of people. Typical candidates include:</p>
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="lp-panel alt" id="benefits">
      <h2><span>Benefits</span> of Microneedling</h2>
      <p className="lp-lead">With PRP, the treatment softens lines, wrinkles, acne scars, and sun damage. It can also shrink the look of pores, add elasticity, and clear the overall tone.</p>
      <div className="ck-benefits">{benefits.map(([icon,title,body])=><article key={title}><img src={'/images/prp/'+icon} alt=""/><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="fl-cost mn-cost" id="cost">
      <div>
        <h2>Cost of Microneedling in Chicago</h2>
        <p>Microneedling in Chicago typically ranges from <strong>$100 to $300</strong> per session. Adding PRP is usually <strong>$500 to $1,200</strong> per session. Price depends on the area, how many passes, and the provider.</p>
        <p>Your aesthetician gives a firm quote at the consultation, after looking at your skin and the result you want.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-split mn-media" id="experts">
      <div>
        <h2>We Are Experts in <span>Microneedling</span></h2>
        <p>Comfort and a plan that fits you come first. The team builds the series around your skin, not a template, because concerns are not the same from one person to the next.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/prp/doctor.webp" alt="Provider at Laser Skin and Wellness Center"/>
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
