'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const GALLERY='/before-and-after';

const toc:[string,string][]=[
  ['#what','What Is Pico\nLaser?'],
  ['#targets','What We Treat'],
  ['#experience','The Pico Laser\nExperience'],
  ['#compare','Pico vs.\nTraditional'],
  ['#pricing','Investment\n& Pricing'],
  ['#faq','FAQs']
];
const tattoo=[
  ['All Colors Welcome','Successfully targets and shatters dark, stubborn blue and green inks, and complex multi-colored tattoos.'],
  ['Fewer Sessions','Breaks down ink into microscopic dust, allowing your body to clear it faster than traditional lasers require.'],
  ['Cover-Up Ready','Perfect for fading an old piece so your artist has a clean canvas for a crisp new cover-up design.']
];
const tone=[
  ['Hyperpigmentation & Melasma','Safely lightens sunspots, age spots, freckles, and stubborn hormonal pigmentation across all skin types.'],
  ['Acne Scars & Texture','Smooths textured acne pitting and minimizes enlarged pores by triggering natural collagen and elastin production.'],
  ['Brightening & Radiance','Evens out overall skin tone on the face, neck, chest, and hands for a fresh, luminous glow.']
];
const steps:[string,string][]=[
  ['Consultation & Custom Mapping','Every treatment starts with a professional skin or tattoo assessment. We analyze ink density, skin type, and medical history to program the exact wavelength your treatment requires.'],
  ['Comfortable Procedure','We prioritize your comfort and can apply a topical numbing agent based on your treatment area. Most clients describe the sensation as a light, rapid snapping against the skin. Sessions are quick, typically lasting 15 to 30 minutes.'],
  ['Easy Post-Treatment Recovery','You can return to daily activities immediately. For skin rejuvenation, expect mild redness for 24–48 hours. For tattoo removal, the area will be securely bandaged with simple care instructions to keep it clean and hydrated.']
];
const compare:[string,string,string][]=[
  ['Mechanism','Photomechanical pressure waves (No heat damage)','Photothermal (Relies on high skin heating)'],
  ['Average Downtime','24–48 hours of mild redness','5–7 days of peeling or swelling'],
  ['Tattoo Removal Results','Clears tough inks in fewer total treatments','Often leaves ghost images or requires 10+ sessions'],
  ['Skin Discoloration Risk','Extremely low risk of rebound hyperpigmentation','Higher risk, especially for deeper or delicate skin tones']
];
const faqs=[
  {q:'How many sessions will I need?',a:'For skin discoloration, a series of 3 to 5 treatments spaced 4 weeks apart is typically recommended for optimal clearing and collagen building. For tattoo removal, the number of sessions depends on the size, age, and ink depth of the tattoo, but Pico technology typically cuts the traditional timeline in half.'},
  {q:'Is it safe for all skin tones?',a:'Yes. Because Pico Laser uses pressure waves rather than intense heat, it bypasses the surface skin layer. This makes it exceptionally safe and effective for treating pigmentation and removing tattoos on deeper skin tones without causing heat damage or scarring.'},
  {q:'What is the required aftercare?',a:'Keep the treated area hydrated with a gentle, recommended ointment or fragrance-free moisturizer. For facial treatments, apply a broad-spectrum mineral SPF 30+ daily and avoid direct sun exposure or harsh chemical exfoliants for at least 7 days.'}
];

export default function PicoLaser(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="pk-hero">
      <div>
        <h1>Reveal Flawless Skin: Advanced Pico Laser Treatment</h1>
        <p>The ultimate solution to erase stubborn tattoos, clear deep hyperpigmentation, and smooth your complexion with virtually zero downtime.</p>
        <div className="pk-actions">
          <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Schedule a Free Consultation</a>
          <a className="pk-gallery" href={GALLERY}>View Before &amp; After Gallery</a>
        </div>
      </div>
    </section>

    <nav className="fl-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="lp-panel" id="what">
      <h2>What Is <span>Pico Laser</span> Technology?</h2>
      <p className="lp-lead">Traditional lasers rely on intense heat to burn away imperfections, which can cause prolonged redness, discomfort, and peeling. Pico Laser technology operates using ultra-short picosecond pulses (one-trillionth of a second) to deliver rapid energy directly to the target.</p>
      <p className="pk-copy">Instead of heating the surrounding skin, it creates a gentle photomechanical shockwave that shatters target pigment—whether it&apos;s unwanted tattoo ink or skin discoloration—into microscopic particles. Your body&apos;s natural immune system then safely flushes these particles away, revealing clear, renewed skin.</p>
    </section>

    <section className="lp-panel alt" id="targets">
      <h2>Dual-Action Targets: <span>What We Treat</span></h2>
      <div className="pk-grid">
        <article className="pk-card">
          <p className="pk-kicker">1</p>
          <h3>Advanced Tattoo Removal</h3>
          <ul className="pk-points">{tattoo.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ul>
        </article>
        <article className="pk-card">
          <p className="pk-kicker">2</p>
          <h3>Skin Tone Rejuvenation &amp; Discoloration</h3>
          <ul className="pk-points">{tone.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ul>
        </article>
      </div>
    </section>

    <section className="lp-panel" id="experience">
      <h2>The Pico Laser Experience: <span>Step-by-Step</span></h2>
      <ol className="ck-steps pk-steps">{steps.map(([title,body])=><li key={title}><strong>{title}</strong>{body}</li>)}</ol>
    </section>

    <section className="lp-panel alt" id="compare">
      <h2>Pico Laser vs. <span>Traditional Laser</span> Treatments</h2>
      <div className="pk-table-wrap">
        <table className="pk-table">
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Pico Laser</th>
              <th scope="col">Traditional Q-Switched/IPL</th>
            </tr>
          </thead>
          <tbody>{compare.map(([label,pico,traditional])=><tr key={label}>
            <th scope="row">{label}</th>
            <td data-label="Pico Laser">{pico}</td>
            <td data-label="Traditional Q-Switched/IPL">{traditional}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>

    <section className="lp-panel" id="pricing">
      <h2>Investment &amp; <span>Pricing</span></h2>
      <div className="pk-prices">
        <article>
          <h3>Tattoo Removal</h3>
          <p className="pk-amt"><small>Starts at</small>$125</p>
          <p>per session for a small area (up to the size of a quarter). Custom quotes are provided during consultation for larger pieces.</p>
        </article>
        <article>
          <h3>Full Face Hyperpigmentation</h3>
          <p className="pk-amt"><small>Starts at</small>$250</p>
          <p>per session to clear sun damage, melasma, and uneven skin tone.</p>
        </article>
      </div>
      <p className="lp-lead pk-note">Ask about our multi-session packages to bundle your treatments for optimal results.</p>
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
      <h2>Ready to <span>Transform Your Skin?</span></h2>
      <p>Whether you&apos;re looking to clear a past tattoo or uncover a brighter, more even complexion, our certified team is here to help. Book your personalized skin analysis today.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book My Consultation</a>
    </section>
  </SiteFrame>;
}
