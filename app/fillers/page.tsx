'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#what','What is a Dermal Filler?'],
  ['#types','Different Types of\nInjectable Fillers'],
  ['#sites','Injection Sites'],
  ['#procedure','Filler Procedure Overview'],
  ['#recovery','Recovery after Dermal\nFiller Treatment'],
  ['#fit','Ideal Candidate for\nFacial Fillers'],
  ['#benefits','Benefits of Facial Fillers'],
  ['#cost','Cost of Dermal Fillers'],
  ['#why','Why Choose Us for Your\nDermal Filler Treatment?']
];
const types:[string,string][]=[
  ['Hyaluronic Acid','A naturally occurring substance in the body, hyaluronic acid fillers add volume and hydration to the skin. They are versatile, commonly used for facial wrinkles and lip augmentation, and can be dissolved if needed.'],
  ['Calcium Hydroxyapatite','This mineral-like compound stimulates natural collagen production while providing immediate volume. It\'s often used for deeper wrinkles and facial contouring, with results lasting longer than hyaluronic acid fillers.'],
  ['Poly-l-lactic Acid','A biocompatible synthetic substance, poly-l-lactic acid works by stimulating the body\'s own collagen production. It provides gradual, long-lasting results and is typically used for treating deeper facial wrinkles and restoring facial volume.']
];
const sites:[string,string,string?][]=[
  ['Marionette lines','Vertical lines from mouth corners to chin'],
  ['Smile lines','Creases around the mouth'],
  ['Nasolabial folds','Deep creases from nose to mouth'],
  ['Cheeks','Enhance volume and lift in this area below the eyes','/fillers/cheeks'],
  ['Lips','Augmenting fullness and shape of both upper and lower lips','/fillers/lips'],
  ['Jawline','Enhance definition along the lower edge of the jaw','/fillers/jawline'],
  ['Chin','The protruding area below the lower lip can be augmented','/fillers/chin']
];
const steps:[string,string][]=[
  ['Consultation','Your journey begins with a thorough consultation with our expert team. We\'ll take the time to understand your aesthetic goals, assess your facial anatomy, and discuss your medical record. Using our advanced imaging technology, we can even show you a preview of potential results. Together, we\'ll develop an individualized treatment plan tailored to your unique needs and desires. This step is crucial in ensuring you achieve the natural-looking results you\'re seeking.'],
  ['Preparation','Once your treatment plan is established, we\'ll prepare you for the procedure. The treatment area will be thoroughly cleansed to minimize any risk of infection. We understand that comfort is a priority, so we offer various options to ensure a pain-free experience. Depending on your preference and the areas being treated, we may apply a topical numbing cream, use a local anesthetic, or employ our advanced cooling technology to minimize discomfort.'],
  ['Injection','The actual injection process is where the art and science of facial fillers come together. Using ultra-fine needles or cannulas, our skilled practitioners will carefully inject the chosen filler into the targeted areas. The amount and type of filler used will depend on your specific needs and desired results.'],
  ['Review and After-Care Instructions','One of the most exciting aspects of dermal fillers is the immediate effects. Once the treatment is complete, we\'ll provide you with a mirror so you can see your refreshed appearance right away. Your practitioner will review the results with you, ensuring you\'re satisfied with the outcome. We\'ll then go over detailed post-treatment care instructions to help you maximize your results and minimize any potential side effects. This includes guidance on activities to avoid, how to care for the injected areas, and what to expect in the days following your treatment.']
];
const fit=[
  'You have moderate to severe facial creases and folds, such as deep nasolabial folds (lines from the nose to the corners of the mouth) or forehead lines.',
  'You\'ve experienced facial volume loss due to aging or weight loss.',
  'You desire natural looking lip augmentation or want to correct asymmetry in your lips.',
  'You have recessed scars that you\'d like to fill out.',
  'You\'re looking for a non-surgical way to enhance your facial contours.',
  'You have realistic expectations about the results of the treatment.'
];
const benefits=[
  ['b1.png','Immediate Results','Unlike some treatments that require weeks or months to see effects, facial fillers provide immediate improvement in appearance.'],
  ['b2.png','Minimal Downtime','Most patients can return to their normal activities right after treatment.'],
  ['b3.png','Versatility','Fillers can address a wide range of concerns, from fine lines to deep wrinkles and volume loss.'],
  ['b4.png','Boost in Confidence','By improving your appearance, injectable fillers can significantly boost your self-esteem and confidence.'],
  ['b5.png','Customizable Treatment','The amount and type of specific filler can be tailored to your specific needs and desired outcomes.'],
  ['b6.png','Stimulation of Collagen Production','Some injectable fillers can stimulate your body\'s natural collagen production, leading to longer-lasting results.'],
  ['b7.png','Non-Surgical Option','Facial filler treatment offers a non-surgical alternative to more invasive procedures like facelifts.']
];
const faqs=[
  {q:'How long do dermal fillers last?',a:'Most patients enjoy results for up to two years, depending on the type of filler used, the treatment area, and individual metabolism.'},
  {q:'Are dermal fillers painful?',a:'Fillers are minimally invasive, and most patients tolerate the injections well, with only mild, temporary swelling or bruising afterward.'},
  {q:'What\'s the difference between hyaluronic acid and other filler types?',a:'Hyaluronic acid (HA) fillers attract moisture for smooth, natural-looking, immediately reversible results. Calcium hydroxylapatite (CaHA) fillers add volume while stimulating your body\'s own collagen production. Poly-L-lactic acid (PLLA) fillers work gradually, encouraging collagen growth for a longer-term, progressive improvement.'},
  {q:'Can dermal fillers be dissolved/reversed?',a:'Hyaluronic acid fillers can be dissolved with an enzyme (hyaluronidase) if needed. Other filler types, like calcium hydroxylapatite or poly-L-lactic acid, are longer-lasting and are not reversible in the same way.'},
  {q:'How much do dermal fillers cost?',a:'Dermal fillers in Chicago typically range from $600 to $1,200 per syringe, and most treatments require more than one syringe for optimal results.'}
];

export default function Fillers(){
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
    <section className="fl-hero">
      <div>
        <h1>Fillers in Chicago, IL</h1>
        <p>Are you looking to restore your youthful appearance and enhance your facial contours? Dermal fillers might be the perfect solution for you. At Laser Skin and Wellness Center, we offer state-of-the-art dermal filler treatments to help you achieve a more youthful and refreshed look. Dermal fillers offer a powerful yet subtle way to rejuvenate your appearance and boost your confidence. With minimal downtime and immediate results, it&apos;s no wonder they&apos;ve become one of the most popular cosmetic treatments in Chicago and beyond.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split" id="what">
      <img src="/images/fillers/about.webp" alt="Dermal filler consultation"/>
      <div>
        <h2>What Is a <span>Dermal Filler?</span></h2>
        <p>Dermal fillers, also known as facial fillers or injectable fillers, are gel-like substances injected beneath the skin to restore volume, smooth lines, soften creases, or enhance facial contours. Many dermal fillers are composed of hyaluronic acid, a naturally occurring substance in the body that helps maintain skin hydration and volume.</p>
        <p>These soft tissue fillers have gained immense popularity in recent years as a non-surgical alternative to combat signs of aging. They offer a way to address various concerns, from smoothing out smile lines and marionette lines to plumping lips and restoring lost volume to sunken cheeks.</p>
      </div>
    </section>

    <section className="fl-split alt" id="types">
      <img src="/images/fillers/types.webp" alt="Injectable filler syringes"/>
      <div>
        <h2>Different Types <span>of Injectable Fillers</span></h2>
        {accordion(types,type,setType)}
      </div>
    </section>

    <section className="fl-split" id="sites">
      <img src="/images/fillers/sites.webp" alt="Facial filler injection sites"/>
      <div>
        <h2><span>Injection</span> Sites</h2>
        <ul className="fl-sites">{sites.map(([name,body,href])=><li key={name}>{href?<a href={href}>{name}</a>:<strong>{name}</strong>}: {body}</li>)}</ul>
      </div>
    </section>

    <section className="fl-split alt" id="procedure">
      <img src="/images/fillers/procedure.webp" alt="Filler procedure"/>
      <div>
        <h2>Filler <span>Procedure Overview</span></h2>
        <p>The facial filler treatment session is a minimally invasive procedure that can typically be completed in a single office visit at Laser Skin and Wellness Center. The entire process usually takes between 30 to 90 minutes, depending on the number of injection sites and the complexity of your treatment plan. At Laser Skin and Wellness Center, we never rush our procedures — we take the time necessary to ensure optimal results and your complete satisfaction. Our goal is to make your experience as comfortable and rewarding as possible.</p>
        {accordion(steps,step,setStep)}
        <p>Remember, while you&apos;ll see immediate improvement, the final results of your dermal filler treatment will continue to develop over the next few weeks as the filler settles and integrates with your tissues. The longevity of your results can vary depending on the type of filler used, the area treated, and your individual metabolism, but most of our patients enjoy their enhanced appearance for up to two years before considering a touch-up treatment.</p>
      </div>
    </section>

    <section className="fl-recovery" id="recovery">
      <div>
        <h2><span>Recovery</span> after Dermal Filler Treatment</h2>
        <p>One of the major advantages of dermal fillers is the minimal downtime associated with the procedure. Most patients can return to their normal activities immediately after injectable treatment. However, there are a few things to keep in mind during your recovery:</p>
        <ol>
          <li>Mild swelling, redness, or bruising at the injection site is common and typically subsides within a few days.</li>
          <li>Avoid touching or massaging the treated areas for the first 24-48 hours unless instructed otherwise by your practitioner.</li>
          <li>Stay hydrated and avoid excessive sun exposure, intense heat, or strenuous exercise for the first day or two after treatment.</li>
        </ol>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/fillers/recovery.webp" alt="Patient after a dermal filler treatment"/>
    </section>

    <section className="fl-split" id="fit">
      <img src="/images/fillers/candidate.webp" alt="Ideal candidate for facial fillers"/>
      <div>
        <h2><span>Ideal Candidate</span> for Facial Fillers</h2>
        <p>Injectable fillers can be an excellent option for many individuals looking to enhance their appearance. You might be an ideal candidate if:</p>
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
        <p>It&apos;s important to note that dermal fillers may not be suitable for everyone. During your consultation, our practitioner will review your medical history and determine if you&apos;re a good candidate for the procedure.</p>
      </div>
    </section>

    <section className="fl-benefits" id="benefits">
      <h2><span>Benefits</span> of Facial Fillers</h2>
      <p>Injectable fillers offer numerous benefits, which is why they&apos;ve become such a popular treatment option. Some of the key advantages include:</p>
      <div>{benefits.map(([icon,title,body])=><article key={title}><img src={'/images/fillers/'+icon} alt=""/><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="fl-cost" id="cost">
      <div>
        <h2>Cost of Dermal Fillers</h2>
        <p>Dermal fillers cost in Chicago typically ranges from <strong>$600 to $1,200</strong> per syringe. Keep in mind that most treatments require multiple syringes for optimal results. For example, treating nasolabial folds might require 1-2 syringes, while a full facial rejuvenation could use 4-6 syringes or more.</p>
        <p>The cost of fillers in Chicago can vary depending on several factors, including the type of filler used, the amount needed, and the areas being treated. At Laser Skin and Wellness Center, we believe in transparent pricing and will provide you with a detailed cost breakdown during your consultation.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="fl-why" id="why">
      <h2>Why Choose Us for Your <span>Dermal Filler Treatment?</span></h2>
      <p>When it comes to enhancing your appearance with facial fillers, choosing the right provider is crucial. At Laser Skin and Wellness Center in Chicago, we don&apos;t just offer treatments — we provide an experience tailored to your unique needs and desires. Imagine stepping into our state-of-the-art facility, where cutting-edge technology meets a warm, welcoming atmosphere. From the moment you arrive for your personalized consultation, you&apos;ll feel the difference. We don&apos;t believe in one-size-fits-all solutions; instead, we craft individualized treatment plans that consider your unique facial structure and aesthetic goals. Safety is paramount in everything we do. Our practitioners are always at the forefront of industry advancements, regularly attending training sessions and conferences to bring you the latest techniques.</p>
      <p>Choose us, and you&apos;re not just selecting a treatment — you&apos;re opting for an experience that combines expertise, personalized care, and a genuine commitment to your satisfaction. Ready to explore how injectable fillers can enhance your natural beauty? Schedule a consultation with us today. Our team will work with you to develop a personalized treatment plan that addresses your unique concerns and helps you achieve a more youthful appearance.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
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
