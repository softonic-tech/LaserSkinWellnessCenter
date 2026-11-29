'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Is AlloClae BBL?'],
  ['#ingredient','The Ingredient'],
  ['#prep','Preparing'],
  ['#procedure','The Procedure'],
  ['#recovery','Recovery'],
  ['#results','Results'],
  ['#fit','Who Is a Good\nCandidate?'],
  ['#benefits','Benefits'],
  ['#cost','Cost in Chicago']
];
const ingredient:[string,string][]=[
  ['Allograft fat','AlloClae is processed human fat, ethically sourced from accredited tissue banks. It is not a synthetic filler.'],
  ['Screened and purified','The tissue is screened and purified so the material placed is sterile and biocompatible.'],
  ['A tissue scaffold','It holds volume right away and gives your body a natural scaffold to integrate over time.'],
  ['Soft to the touch','The enhancement is meant to look and feel like your own tissue, not a firm implant.']
];
const prep=[
  'Come in for a consult. A virtual visit is available on WhatsApp or FaceTime',
  'Share your full medical history, medications, and allergies',
  'Pause aspirin, NSAIDs, and other bruise-prone supplements as directed',
  'Drink water, and skip alcohol in the days before treatment',
  'Wear comfortable clothing the day of your visit',
  'Follow any extra prep Dr. Parikh gives you at the consult'
];
const steps:[string,string][]=[
  ['Consultation','Dr. Parikh reviews your goals in a one-to-one visit and decides how much AlloClae fits the shape you want.'],
  ['Preparation','The area is cleansed. Numbing cream or local anesthesia is applied so you stay comfortable.'],
  ['Placement','AlloClae is placed above the muscle, in the zones that need volume, lift, or balance.'],
  ['A symmetry check','She checks contour and balance and adjusts before you leave.'],
  ['After the visit','Antibiotics may be prescribed for a few days.']
];
const immediate=[
  'Mild swelling, bruising, or tenderness is normal and usually fades in a few days',
  'Take the antibiotics prescribed for the days after treatment',
  'Sleep on your stomach, as directed',
  'Skip long periods of sitting or pressure on the area at first'
];
const later=[
  'Follow the aftercare you are given at the visit',
  'Come back for any follow-up that is recommended',
  'Keep a stable weight and a steady routine so the shape holds',
  'Ask Dr. Parikh about care that fits your result'
];
const fit=[
  'You want a fuller, rounder, or more lifted shape',
  'You want to soften hip dips or add projection',
  'You prefer a non-surgical visit with no real downtime',
  'You are in good general health',
  'You want a subtle to moderate change, with a realistic goal'
];
const benefits:[string,string][]=[
  ['Same-day volume','You leave with more shape. The result is visible as soon as treatment is done.'],
  ['Little downtime','Most people go back to daily activities the same day.'],
  ['No general anesthesia','Numbing cream and local anesthesia are used instead.'],
  ['A natural feel','Allograft tissue integrates for a soft, realistic result.'],
  ['Volume you can plan','The amount is set to the shape you asked for.'],
  ['No incisions','There are no cuts and no surgical scar.']
];
const versus:[string,string][]=[
  ['No fat harvest','A surgical BBL takes fat from another area with liposuction. AlloClae is prepared tissue, so there is no donor site on your body.'],
  ['No general anesthesia','The visit uses numbing cream and local anesthesia, in the office.'],
  ['A shorter recovery','Surgical BBL means incisions and a long heal. This visit does not.']
];
const effects=[
  'Mild swelling or tenderness where AlloClae was placed',
  'Bruising or redness that fades',
  'Discomfort that settles within a few days to a week'
];
const factors=[
  'How much AlloClae the plan needs',
  'Your anatomy and the shape you want',
  'Whether another treatment is added'
];
const why:[string,string][]=[
  ['Dr. Shermi Parikh','Founder of Laser Skin & Wellness Center, with more than 20 years in dermatology and aesthetic medicine.'],
  ['A plan for your shape','Volume, projection, and balance are set in a one-to-one consult, not from a template.'],
  ['An office visit','No general anesthesia, no incisions, and no long recovery.'],
  ['Chicago patients','People come in for hip dips, projection, and a lower-body shape that still looks like them.']
];
const faqs=[
  {q:'How long does the procedure take?',a:'Most visits finish within an hour. A larger volume can take a little longer.'},
  {q:'Is the procedure painful?',a:'Numbing cream and local anesthesia go on first. Most people feel mild pressure and little discomfort.'},
  {q:'How soon can I see results?',a:'Volume shows right away. The final shape settles over the next few days as minor swelling goes down.'},
  {q:'How long do results last?',a:'Typically 1 to 3 years, depending on metabolism, lifestyle, and how much AlloClae was used. Touch-ups can refresh the shape.'},
  {q:'How soon can I return to normal activities?',a:'There is no downtime. Daily activity can resume the same day. Avoid long periods of sitting, and sleep on your stomach as directed.'},
  {q:'Can I get a virtual consultation?',a:'Yes. Visits are in person, or on WhatsApp or FaceTime. For a virtual visit, be in a private place and able to show the treatment area. Note that when you book.'}
];

export default function AlloClae(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="ac-hero">
      <div>
        <h1>Non-Surgical BBL<br/>with AlloClae<br/>in Chicago, IL</h1>
        <p>A non-invasive way to add volume and contour, without surgery or downtime. Dr. Shermi Parikh plans the shape with you.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/ac/hero.webp" alt="Non-surgical BBL with AlloClae"/>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split ac-media" id="what">
      <img src="/images/ac/about.webp" alt="AlloClae syringe and packaging"/>
      <div>
        <h2>What Is Non-Surgical <span>BBL with AlloClae?</span></h2>
        <p>AlloClae adds volume, lift, and shape using purified donor fat. It is placed above the muscle, so the projection looks like your own tissue.</p>
        <p>A surgical Brazilian butt lift needs general anesthesia, liposuction, and a long recovery. This visit does not. See how the two compare on our <a href="/liquid-bbl-vs-surgical-bbl">Liquid BBL versus surgical BBL</a> page.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="ingredient">
      <h2>AlloClae: The <span>Key Ingredient</span></h2>
      <p className="lp-lead">AlloClae is a structural adipose matrix. It is human fat that has been processed for large-volume contouring, not a gel filler.</p>
      <ul className="ac-cards">{ingredient.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="ex-band" id="prep">
      <div className="ex-fit-head">
        <h2>Preparing for Your <span>AlloClae BBL</span></h2>
        <p>Prep is specific to you. These are the steps most people follow before the visit. Photos of results are in the <a href={GALLERY} target="_blank" rel="noopener noreferrer">before-and-after gallery</a>.</p>
      </div>
      <div className="ex-fit-row ac-fit">
        <ul className="fl-checks">{prep.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/ac/prep.webp" alt="Shape and contour before AlloClae treatment"/>
      </div>
    </section>

    <section className="lp-panel" id="procedure">
      <h2>What Happens <span>During the Procedure?</span></h2>
      <p className="lp-lead">The visit is done in the office and usually finishes within an hour. Most people feel mild pressure or a slight sting once the area is numb.</p>
      <div className="ac-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <img src="/images/ac/procedure.webp" alt="Contour planned for a non-surgical BBL"/>
      </div>
    </section>

    <section className="lp-panel alt" id="recovery">
      <h2>Recovery and <span>Aftercare</span></h2>
      <p className="lp-lead">Recovery is short compared with surgery. A little swelling at the start is expected.</p>
      <div className="ac-cols">
        <div>
          <h3>Right After Treatment</h3>
          <ul className="fl-checks ac-checks">{immediate.map(item=><li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>Keeping the Result</h3>
          <ul className="fl-checks ac-checks">{later.map(item=><li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>

    <section className="fl-split ac-media" id="results">
      <img src="/images/ac/results.webp" alt="Volume and projection after AlloClae"/>
      <div>
        <h2>When Will You <span>See Results?</span></h2>
        <p>Volume and projection show as soon as the visit ends. The final shape settles over the next few days, once minor swelling eases.</p>
        <p>Results usually last 1 to 3 years. Metabolism, lifestyle, and how much AlloClae was used all play a part. A touch-up later can refresh the shape.</p>
      </div>
    </section>

    <section className="lp-panel" id="fit">
      <h2>Who Is a Good <span>Candidate?</span></h2>
      <p className="lp-lead">AlloClae suits people who want more shape, volume, or balance without surgery. A consult confirms it is a fit for your anatomy and history.</p>
      <ul className="fl-checks ac-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
      <p className="ac-note">Tell Dr. Parikh about medications, allergies, and health conditions before treatment. She reviews that history so the plan stays safe for you.</p>
    </section>

    <section className="ex-band" id="benefits">
      <div className="ex-fit-head">
        <h2>Benefits of Non-Surgical <span>BBL with AlloClae</span></h2>
        <p>Shape on the day of treatment, without the operating room.</p>
      </div>
      <div className="ex-fit-row ac-fit">
        <ul className="fl-checks">{benefits.map(([title,body])=><li key={title}><strong>{title}.</strong> {body}</li>)}</ul>
        <img src="/images/ac/benefits.webp" alt="Smooth contour after non-surgical buttock enhancement"/>
      </div>
    </section>

    <section className="lp-panel" id="versus">
      <h2>Advantages Over a <span>Surgical BBL</span></h2>
      <p className="lp-lead">A surgical BBL moves your own fat with liposuction, under general anesthesia. AlloClae skips the harvest, the incisions, and the long heal. Read the full comparison of <a href="/liquid-bbl-vs-surgical-bbl">Liquid BBL and surgical BBL</a>.</p>
      <ul className="ac-cards tint">{versus.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel alt" id="risks">
      <h2>Potential Side Effects <span>and Risks</span></h2>
      <p className="lp-lead">Most effects are mild and short. Serious complications are uncommon with an experienced provider, and every risk is covered at your consult.</p>
      <ul className="fl-checks ac-checks">{effects.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="ac-cost" id="cost">
      <h2>AlloClae BBL Cost in Chicago, IL</h2>
      <p className="ac-price">$3,500 – $6,000</p>
      <p>The range depends on how much AlloClae the plan needs. A $500-off promotion is currently available on this procedure.</p>
      <ul>{factors.map(item=><li key={item}>{item}</li>)}</ul>
      <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
    </section>

    <section className="lp-panel" id="why">
      <h2>Your Destination for <span>Buttock Enhancement</span></h2>
      <p className="lp-lead">Laser Skin & Wellness Center focuses on non-invasive treatments and a plan built around the result you want.</p>
      <div className="ac-why">
        <ol>{why.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        <img src="/images/ac/doctor.webp" alt="Dr. Shermi Parikh"/>
      </div>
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
      <h2>Ready to Enhance Your Curves <span>Without Surgery?</span></h2>
      <p>Schedule a consultation at Laser Skin & Wellness Center. In person, or virtually on WhatsApp or FaceTime.</p>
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
