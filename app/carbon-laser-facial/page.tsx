'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const GALLERY='/before-and-after';

const toc:[string,string][]=[
  ['#what','What Is a Carbon\nLaser Facial?'],
  ['#how','How It Works'],
  ['#benefits','Key Benefits'],
  ['#pricing','Investment\n& Pricing'],
  ['#faq','FAQs']
];
const steps:[string,string][]=[
  ['Deep Purifying Mask','We begin by applying a dark, liquid carbon paste to your face. The carbon particles naturally dive deep into your pores, securely bonding themselves to dead skin cells, excess sebum (oil), and hidden impurities.'],
  ['Laser Activation & Vaporization','Once the mask dries, we pass our advanced laser over your skin. The laser light is highly attracted to the black carbon particles. When the laser fires, it safely implodes the carbon, instantly vaporizing it.'],
  ['Immediate Micro-Exfoliation','As the carbon disappears, it carries away the trapped oil, dirt, and dead skin cells right along with it. Simultaneously, the laser sends gentle heat into the deeper layers of your skin, stimulating fresh collagen production.']
];
const benefits:[string,string][]=[
  ['Deep Pore Detox','Instantly clears out blackheads, empties congested pores, and shrinks oil-producing glands to combat stubborn acne.'],
  ['Instant Exfoliation','Sweeps away dull, dead surface cells to reveal soft, velvety-smooth skin texture immediately after treatment.'],
  ['Collagen Boost & Tightening','The laser’s thermal energy triggers a natural healing response, tightening loose pores and smoothing out fine lines.'],
  ['Zero Downtime','Walk in and walk out with a fresh, matte glow. Your skin will not visibly peel or flake, making it the perfect pre-event refresh.']
];
const faqs=[
  {q:'Does it hurt?',a:'Not at all. The treatment is entirely painless. Most clients describe the sensation as a warm, light tingling or a mild snapping feeling against the skin. You will also hear a slight clicking sound and notice a smoky aroma as the carbon safely vaporizes.'},
  {q:'Who is this treatment best for?',a:'The Carbon Facial is exceptionally safe and effective for all skin types and tones. It is particularly beneficial for individuals struggling with oily skin, enlarged pores, dull complexions, blackheads, or active acne breakouts.'},
  {q:'What is the required aftercare?',a:'Because there is zero downtime, you can reapply makeup and return to your routine immediately. We simply advise keeping your skin well-hydrated, avoiding harsh chemical exfoliants (like retinols or acids) for 3 days, and applying a broad-spectrum SPF 30+ daily to protect your fresh glow.'}
];

export default function CarbonLaserFacial(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="pk-hero">
      <div>
        <h1>The Carbon Laser Facial: Instant Glow &amp; Deep Pore Detox</h1>
        <p>Reveal a smoother, clearer complexion with the ultimate &quot;Hollywood Peel&quot;—completely painless with zero downtime.</p>
        <div className="pk-actions">
          <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Schedule My Glow Facial</a>
          <a className="pk-gallery" href={GALLERY}>View Treatment Gallery</a>
        </div>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="lp-panel" id="what">
      <h2>What Is a <span>Carbon Laser Facial?</span></h2>
      <p className="lp-lead">Often called the &quot;Hollywood Peel,&quot; the Carbon Laser Facial is an advanced, non-invasive treatment designed to deeply purify, exfoliate, and instantly brighten your skin. It combines a specialized medical-grade carbon paste with state-of-the-art laser technology to blast away skin imperfections from the inside out.</p>
      <p className="pk-copy">It is the perfect &quot;lunchtime procedure&quot; for anyone looking to clear up active acne, tighten large pores, reduce oily shine, and achieve an immediate red-carpet radiance without any peeling or flaking.</p>
    </section>

    <section className="lp-panel alt" id="how">
      <h2>The Science Behind the Glow: <span>How It Works</span></h2>
      <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="lp-panel cl-benefits" id="benefits">
      <h2>Key <span>Benefits</span></h2>
      <div className="pk-grid">{benefits.map(([title,body])=><article className="pk-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="lp-panel alt" id="pricing">
      <h2>Investment &amp; <span>Pricing</span></h2>
      <div className="pk-prices single">
        <article>
          <h3>Carbon Laser Facial</h3>
          <p className="pk-amt"><small>Starts at</small>$250</p>
          <p>per session.</p>
        </article>
      </div>
      <p className="lp-lead pk-note">We recommend a series of 3 sessions for long-term oil control and collagen building, or a single session right before a major event for an instant skin refresh.</p>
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

    <section className="fl-why">
      <h2>Ready for Your <span>Instant Skin Reset?</span></h2>
      <p>Experience the deep-cleansing facial trusted by celebrities worldwide. Book your Carbon Laser Facial today and step out with beautifully radiant skin.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book My Carbon Facial</a>
    </section>
  </SiteFrame>;
}
