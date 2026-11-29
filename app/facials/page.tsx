'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';

const toc:[string,string][]=[
  ['#menu','Our Facial\nTreatments'],
  ['#pair','Complementary\nTreatments'],
  ['#recovery','Recovery &\nAftercare'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#benefits','Benefits of\nFacials'],
  ['#cost','Cost in Chicago'],
  ['#why','Why Choose\nOur Center'],
  ['#faq','FAQs']
];
const menu:[string,string,string][]=[
  ['Oxygen Facials','1 hour','Revives dull skin, helps troubled skin, and clears clogged pores for a brighter complexion.'],
  ['Firming Peptide Facials','20 minutes or 1 hour','Repairs and renews every skin type with anti-aging peptides and LED light therapy, for a firm, luminous glow.'],
  ['Hydrating Facials','1 hour','Restores moisture for dry or sensitive skin with antioxidant-rich serums and a gentle approach that calms redness.'],
  ['Anti-Aging Facial','','Softens fine lines and wrinkles and plumps the skin with anti-aging products.'],
  ['Microdermabrasion','30 minutes','A cleansing exfoliation that lifts dull surface skin.'],
  ['Customized Facial','1 hour','The esthetician builds the facial around your skin and includes microdermabrasion.']
];
const addons:[string,string,string][]=[
  ['LED Add-On','20 minutes','LED therapy can be added to any facial area for an extra benefit on top of the treatment you already booked.'],
  ['Red Light Therapy','20 minutes, $30','Targeted red light with any facial, to support rejuvenation and healing.'],
  ['Brow Wax and Tint','With a facial or on its own','Brow wax and brow tinting can be added to your facial, or booked by themselves.']
];
const tips=[
  'A little flush is common and fades quickly',
  'Skip direct sun, harsh exfoliants, and heavy makeup for 24 hours',
  'Use sunscreen and gentle products so the result holds'
];
const fit=[
  'Sensitive skin',
  'Mature skin',
  'Oily skin',
  'Acne-prone skin',
  'A specific concern to work on',
  'Keeping a natural glow'
];
const benefits=[
  'Brightens dull skin',
  'Clears clogged pores',
  'Hydrates dry patches',
  'Supports cell renewal',
  'Boosts collagen with peptides, antioxidants, and LED',
  'Improves elasticity and softens fine lines',
  'A smoother, firmer look with regular visits'
];
const faqs=[
  {q:'What are the benefits of a med spa facial compared with one at home?',a:'Licensed estheticians use professional products and equipment to cleanse, exfoliate, and nourish the skin. A med spa facial can reach deeper, support circulation, calm inflammation, and deliver nutrients more effectively than a routine at home.'},
  {q:'Can facials help treat acne?',a:'Yes. High-frequency facials and certain peels can reduce acne-causing bacteria, clear congested pores, and calm active breakouts. The plan is built around the cause of the acne as well as the irritation.'},
  {q:'How do facials help with wrinkles and fine lines?',a:'Firming peptides and LED light therapy stimulate collagen. Over time that smooths fine lines, supports elasticity, and helps the skin look younger.'},
  {q:'Are the facials good for dry or sensitive skin?',a:'Yes. Hydrating facials use antioxidant-rich serums and a gentle method to restore moisture, ease redness, and calm reactive skin.'},
  {q:'Is there a facial for someone who wants to relax?',a:'Yes. The facials are built for results, and many include a massage or a calming mask. You can come in for a concern or simply for the hour itself.'},
  {q:'Do the treatments support skin over the long term?',a:'They do. Beyond the glow you see that day, regular facials support cell turnover, help the skin take in nutrients, and keep hydration balanced.'}
];

export default function Facials(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero fc-hero">
      <div>
        <h1>Facials<br/>in Chicago, IL</h1>
        <p>A professional facial rejuvenates the skin and is shaped around the concern in front of us, from early aging and acne to an hour of care. The result is a healthier, more radiant complexion.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="lp-panel alt" id="menu">
      <h2>Our Facial <span>Treatments</span></h2>
      <p className="lp-lead">Laser Skin &amp; Wellness Center offers these facials. Your esthetician matches the one to your skin.</p>
      <ul className="fc-menu">{menu.map(([title,time,body])=><li key={title}>{time&&<span>{time}</span>}<h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel" id="pair">
      <h2>Complementary <span>Treatments</span></h2>
      <p className="lp-lead">Add-ons that sit on top of a facial, or, for brows, can be booked on their own.</p>
      <div className="fc-pair">
        <img src="/images/fc/pair.webp" alt="Calm, even skin after a facial"/>
        <div>{addons.map(([title,time,body])=><article key={title}><span>{time}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>

    <section className="lp-panel alt" id="recovery">
      <h2><span>Recovery</span> and Aftercare</h2>
      <p className="lp-lead">Most facials need almost no downtime. The skin can look slightly flushed, then it settles.</p>
      <ul className="fc-tips">{tips.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Who Is a Good <span>Candidate?</span></h2>
        <p>Facials suit virtually every skin type. The visit is adjusted whether you want to change something or simply keep the glow you have.</p>
      </div>
      <div className="fc-fit-wrap">
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="ex-band fc-benefits" id="benefits">
      <div className="ex-fit-head">
        <h2><span>Benefits</span> of Professional Facials</h2>
        <p>A professional facial does more than clean the surface. Advanced ingredients and light therapy work with the treatment.</p>
      </div>
      <div className="ex-fit-row fc-fit">
        <ul className="fl-checks">{benefits.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/fc/benefits.webp" alt="A professional facial in progress"/>
      </div>
    </section>

    <section className="fl-cost fc-cost" id="cost">
      <div>
        <h2>Cost of Facials in Chicago, IL</h2>
        <p>Facials in Chicago typically range from <strong>$75 to $250</strong>. Price depends on the facial, the length of the visit, and whether it includes microdermabrasion, an enzyme peel, or another advanced step.</p>
        <p>Technology and specialized products can move the quote. There is an option for most concerns and most budgets. Your esthetician confirms the price at the consultation.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="lp-panel alt fc-why" id="why">
      <h2>A Top Destination <span>for Facials</span></h2>
      <p className="lp-lead">A facial here moves between clinical precision and an easy, sensory pace. Exfoliation and hydration are planned together, and the treatment is adjusted to how your skin responds that day.</p>
      <p className="lp-lead">Active ingredients sit alongside a massage that calms the skin. Clients leave looking refreshed, with results that show right away and care that holds up over time.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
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
      <h2>Address Your Skin <span>Concerns Today</span></h2>
      <p>Schedule a facial at Laser Skin &amp; Wellness Center. The team can help with dullness, acne, dryness, and early lines.</p>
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
