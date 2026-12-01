'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';

const toc:[string,string][]=[
  ['#how','How Does It Work?'],
  ['#benefits','Benefits of Treatment'],
  ['#expect','What to Expect']
];
const how:[string,string][]=[
  ['Microneedling','Microneedling creates controlled microchannels in the skin, stimulating the body\'s natural healing response and promoting collagen and elastin production.'],
  ['Exosomes','Exosomes are microscopic particles involved in cellular communication. They are being studied for their potential to support skin recovery, improve hydration, and enhance overall skin rejuvenation.'],
  ['PDRN','PDRN (Polydeoxyribonucleotide) consists of DNA fragments that are being studied for their potential to support tissue repair, hydration, and skin renewal.']
];
const benefits=[
  'Softens the appearance of fine lines and wrinkles',
  'Improves skin texture and tone',
  'Minimizes the appearance of enlarged pores',
  'Reduces the appearance of acne scars',
  'Promotes collagen production',
  'Helps improve skin firmness and elasticity',
  'Promotes a smoother, brighter, and more youthful-looking complexion'
];
const expect:[string,string][]=[
  ['Right after','Mild redness, sensitivity, and swelling may occur.'],
  ['The next few days','Most patients experience a few days of recovery.'],
  ['Your plan','A customized series of treatments may be recommended to achieve optimal results.']
];
const faqs=[
  {q:'How does microneedling with exosomes and PDRN work?',a:'Microneedling creates controlled microchannels that stimulate collagen and elastin. Exosomes and PDRN are then used with the treatment. Both are being studied for their potential to support recovery, hydration, and skin renewal.'},
  {q:'What should I expect afterward?',a:'Mild redness, sensitivity, and swelling may occur. Most patients experience a few days of recovery.'},
  {q:'How many treatments will I need?',a:'A customized series of treatments may be recommended to achieve optimal results. That plan is set during your consultation.'},
  {q:'Is this a vampire facial?',a:'No. This treatment pairs microneedling with exosomes and PDRN. It does not use plasma from your own blood.'}
];

export default function MicroneedlingExosomes(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero mn-hero">
      <div>
        <h1>Microneedling with<br/>Exosomes &amp; PDRN</h1>
        <p>Advanced skin rejuvenation for healthier, smoother, more radiant skin.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Schedule Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split mn-media" id="about">
      <img src="/images/prp/about.webp" alt="Microneedling treatment"/>
      <div>
        <h2>Advanced <span>Skin Rejuvenation</span></h2>
        <p>Take your skin rejuvenation to the next level at Laser Skin and Wellness Center with microneedling combined with exosomes and PDRN. This advanced treatment combines collagen stimulation with innovative skin-conditioning ingredients to address visible signs of aging and improve overall skin quality.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="how">
      <h2>How Does <span>It Work?</span></h2>
      <div className="mn-how">{how.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="lp-panel mn-benefits" id="benefits">
      <h2><span>Benefits</span> of Treatment</h2>
      <ul className="fl-checks">{benefits.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="fl-recovery mn-recovery" id="expect">
      <div>
        <h2>What to <span>Expect</span></h2>
        <ol>{expect.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
      </div>
      <img src="/images/prp/recovery.webp" alt="Skin after microneedling"/>
    </section>

    <section className="fl-split mn-media" id="glow">
      <div>
        <h2>Reveal Your <span>Natural Glow</span></h2>
        <p>Experience a personalized approach to skin rejuvenation designed to address your unique skin concerns and aesthetic goals.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Schedule Your Consultation</a>
        <p className="mn-note">Results vary by individual. The additional benefits of exosomes and PDRN are still being studied.</p>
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
