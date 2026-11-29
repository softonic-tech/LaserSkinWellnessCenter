'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='/financing';
const GALLERY='https://laserskinwellnesscenter.com/before-and-after/';

const toc:[string,string][]=[
  ['#what','What Is Laser Genesis?'],
  ['#concerns','Skin Concerns'],
  ['#procedure','Laser Genesis\nProcedure'],
  ['#recovery','Recovery &\nAftercare'],
  ['#pair','Complementary\nProcedures'],
  ['#fit','Candidates for\nLaser Genesis'],
  ['#benefits','Benefits of\nLaser Genesis'],
  ['#cost','Cost in Chicago'],
  ['#why','Why It Is a\nTop Choice']
];
const concerns:[string,string][]=[
  ['Fine Lines and Wrinkles','Heat stimulates collagen so the skin looks plumper and fine lines soften. Tissue regenerates over time, and the surface looks smoother.'],
  ['Redness and Rosacea','The laser targets vessels under the skin and calms diffuse redness and flushing. Tone looks more even, with a treatment that stays comfortable.'],
  ['Acne Scarring','Collagen repair improves the look of acne scars across a series of visits. Texture evens out and scars become less visible.'],
  ['Enlarged Pores','Collagen and elastin support tightens the look of enlarged pores. Texture looks smoother and more refined.'],
  ['Skin Tone','New cell turnover helps uneven color, dullness, and rough patches. The complexion looks brighter and more even.'],
  ['Sun Damage','The laser works on pigment so dark spots and sun damage lighten over time. Face and body skin can look healthier.']
];
const steps:[string,string][]=[
  ['Consultation','Skin type, concerns, and fit are reviewed first. The plan is built around redness, fine lines, acne scars, or whatever is showing.'],
  ['Cleansing the Skin','Oil and makeup are removed so the laser reaches a clean surface.'],
  ['Preparing the Skin','A cooling gel or protective barrier can be applied so the visit stays comfortable and the laser works evenly.'],
  ['Laser Application','A handheld device moves across the area in a steady sweep. Gentle heat reaches the dermis and leaves the surface intact. Most people describe it as warm, like sunlight on the skin.'],
  ['Targeting Concerns','Settings are adjusted for redness, pores, texture, or cell turnover so the visit matches the concern.'],
  ['Cooling','Heat stays controlled. Cooling keeps the skin comfortable through the pass.'],
  ['Hydration','A serum or calming mask is applied at the end to soothe the skin and hold moisture.']
];
const tips=[
  'Skip hot showers, saunas, and intense workouts for 24 hours',
  'Do not pick or scratch the skin if it feels dry or flaky',
  'Avoid sun exposure and apply sunscreen daily',
  'Pause harsh products and exfoliants for 24 to 48 hours',
  'Keep the skin hydrated with a gentle moisturizer'
];
const fit=[
  'Enlarged pores',
  'Redness',
  'Acne scars',
  'Fine lines and wrinkles',
  'Rough or uneven texture',
  'Dull, tired-looking skin'
];
const benefits=[
  'Increased collagen for smoother, firmer skin',
  'Improved elasticity and bounce',
  'A softer look to fine lines and wrinkles',
  'Tightened-looking pores',
  'More even tone and texture',
  'No recovery time',
  'A visit that fits a lunch break'
];
const why:[string,string][]=[
  ['Non-Ablative','It stimulates collagen over several sessions instead of removing layers of skin. That avoids the inflammation and long healing of an ablative laser.'],
  ['Safe and Comfortable','It is gentle enough for the eye and mouth area. No anesthetic or numbing cream is required, and the surrounding skin is protected from pigment changes.'],
  ['No Recovery','No special preparation, and you can return to your day right after. A little redness at first is the usual response.'],
  ['Excellent Results','Across sessions spaced a few weeks apart, collagen rebuilds from the inside. Skin looks smoother, more supple, and more radiant.']
];
const faqs=[
  {q:'How long do results last?',a:'After a series of three to six treatments, results can last one to three years. Many people book a maintenance visit once a year to keep the glow.'},
  {q:'Does it hurt?',a:'Most people describe it as relaxing, like a warm massage. No anesthetic or numbing cream is required.'},
  {q:'How many treatments will I need?',a:'Most people reach their goal in four to six sessions. The number depends on the skin and the goal. Annual touch-ups help hold the result.'},
  {q:'When will I see the results?',a:'Some change can show after the first or second visit. The fuller effect builds as new collagen forms, usually within two to three months.'},
  {q:'What skin concerns does Laser Genesis treat best?',a:'It is especially useful for enlarged pores, uneven tone, sun damage, fine lines, redness and rosacea, and acne scarring.'},
  {q:'Is Laser Genesis safe for all skin tones?',a:'Yes. It is used across ethnicities and skin tones. The main reasons to wait are an active infection or an open wound in the treatment area.'}
];

export default function LaserGenesis(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fl-hero lg-hero">
      <div>
        <h1>Laser Genesis<br/>in Chicago, IL</h1>
        <p>Laser Genesis treats fine lines, wrinkles, large pores, uneven texture, redness, and scars. Gentle heat stimulates collagen so the skin looks smoother and firmer, with no downtime.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="fl-split lg-media" id="what">
      <img src="/images/lg/about.webp" alt="Clear, even skin after Laser Genesis"/>
      <div>
        <h2>What Is <span>Laser Genesis?</span></h2>
        <p>Laser Genesis is a non-invasive treatment that heats the dermis, the middle layer of the skin. An Nd:YAG laser delivers controlled warmth below the surface while a handheld device sweeps across the area.</p>
        <p>A visit is usually about 30 minutes, so it fits a busy day. The surface of the skin stays intact.</p>
      </div>
    </section>

    <section className="lp-panel alt" id="concerns">
      <h2>Skin Concerns <span>Addressed</span></h2>
      <p className="lp-lead">The same gentle pass can be aimed at the concern that bothers you most.</p>
      <ul className="lg-concerns">{concerns.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ul>
    </section>

    <section className="lp-panel" id="procedure">
      <h2>Laser Genesis <span>Procedure</span></h2>
      <p className="lp-lead">The visit is short. Collagen keeps forming for weeks afterward, and most people notice a change after one or two sessions. Visits are usually spaced two to four weeks apart.</p>
      <div className="lg-proc">
        <ol className="ck-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
        <img src="/images/lg/procedure.webp" alt="Smooth skin after a Laser Genesis visit"/>
      </div>
    </section>

    <section className="lp-panel alt" id="recovery">
      <h2><span>Recovery</span> and Aftercare</h2>
      <p className="lp-lead">There is no real downtime. A little redness can show at first, then you are back to your day. For the first day or two:</p>
      <ul className="lg-tips">{tips.map(item=><li key={item}>{item}</li>)}</ul>
    </section>

    <section className="lp-panel" id="pair">
      <h2>Complementary <span>Procedures</span></h2>
      <p className="lp-lead">Laser Genesis improves skin quality. These treatments can sit alongside it when volume or expression lines need their own plan.</p>
      <div className="lg-pair">
        <img src="/images/lg/pair.webp" alt="A complementary injectable treatment"/>
        <div>
          <article>
            <h3>Botox</h3>
            <p>Botox relaxes the muscles that crease the forehead, between the brows, and around the eyes. It typically lasts 3 to 4 months, and regular visits can help keep deeper lines from setting in.</p>
            <a href="/botox">See Botox</a>
          </article>
          <article>
            <h3>Dermal Fillers</h3>
            <p>Fillers restore volume Laser Genesis does not replace, in the cheeks, lips, and folds beside the mouth. Laser Genesis works on texture from within. Fillers add shape right away.</p>
            <a href="/fillers">See Fillers</a>
          </article>
        </div>
      </div>
    </section>

    <section className="ex-band" id="fit">
      <div className="ex-fit-head">
        <h2>Candidates for <span>Laser Genesis</span></h2>
        <p>It can improve texture for every skin type. People usually come in with one of these concerns.</p>
      </div>
      <div className="lg-fit-wrap">
        <ul className="fl-checks">{fit.map(item=><li key={item}>{item}</li>)}</ul>
        <p className="lg-note">Laser Genesis is safe for all ethnicities and skin tones. The main reasons to wait are an active infection or an open wound in the area being treated.</p>
      </div>
    </section>

    <section className="ex-band lg-benefits" id="benefits">
      <div className="ex-fit-head">
        <h2><span>Benefits</span> of Laser Genesis</h2>
        <p>Collagen keeps skin firm. This treatment asks the body to repair from the inside, so the change builds across visits.</p>
      </div>
      <div className="ex-fit-row lg-fit">
        <ul className="fl-checks">{benefits.map(item=><li key={item}>{item}</li>)}</ul>
        <img src="/images/lg/benefits.webp" alt="Even, glowing skin after Laser Genesis"/>
      </div>
      <p className="lg-benefit-note">The energy also increases fibroblast activity and blood flow. That supports elastin, clears waste, and brings nutrients to the skin cells.</p>
    </section>

    <section className="fl-cost lg-cost" id="cost">
      <div>
        <h2>Cost of Laser Genesis in Chicago, IL</h2>
        <p>Laser Genesis in Chicago typically ranges from <strong>$100 to $500</strong> per session. Price depends on the size of the area and how many visits the plan includes.</p>
        <p>It is a cosmetic treatment, so insurance does not cover it. Your aesthetician gives a firm quote at the consultation.</p>
        <a className="bc-book" href={FINANCE}>Explore Financing Options</a>
      </div>
    </section>

    <section className="lp-panel alt" id="why">
      <h2>Why Laser Genesis Is a <span>Top Choice</span></h2>
      <ol className="ex-choose">{why.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
      <p className="lp-lead lg-gallery">See Laser Genesis results in the <a href={GALLERY} target="_blank" rel="noopener noreferrer">before-and-after gallery</a>.</p>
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

    <section className="fl-why">
      <h2>Address Your Skin <span>Concerns Today</span></h2>
      <p>Schedule a Laser Genesis consultation at Laser Skin &amp; Wellness Center. The team can help with pores, redness, texture, and early lines.</p>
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
