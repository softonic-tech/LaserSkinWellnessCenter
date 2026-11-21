'use client';
import {useEffect,useState} from 'react';
import Image from 'next/image';
import {ChevronDown,ChevronLeft,ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const VIDEO='https://wp-assets.pilotpractice.com/laserskinwellnesscenter.com/2024/06/WhatsApp-Video-2024-06-18-at-2.31.55-PM.m2.av1.mp4';
const POSTER='https://wp-assets.pilotpractice.com/laserskinwellnesscenter.com/2024/06/WhatsApp-Video-2024-06-18-at-2.31.55-PM.poster.jpg';
const procedures=[
  {title:'Fat-Dissolving Injections',body:[
    'The first part of our treatment involves deoxycholic acid injections, which disrupt and dissolve stubborn fat cells in the body. These injections are done every 2 weeks. Combined with other procedures in Body Sculpt Fast Track®, they can give accelerated results so patients may see improvements even after 1 session! Our injections work best for love handles, bra rolls, and other areas of unwanted body fat.',
    'The main advantage of injections is that they permanently eliminate small pockets of fat that are resistant to diet and exercise. Once dissolved, those stubborn fat cells cannot grow back. While patients still need to maintain a healthy lifestyle, they can enjoy their sculpted appearance for a long time. This makes our Body Sculpt Fast Track® technique an excellent solution for addressing specific areas that regular fitness and nutrition efforts may miss.'
  ]},
  {title:'Ultrasonic Cavitation',body:[
    'Ultrasonic cavitation is a revolutionary fat-reduction procedure that uses high-frequency ultrasound waves to target excess fat under the skin. The waves create a strong vibration effect, causing the fat cells to rupture and release their contents without damaging surrounding tissues. The released fat is then naturally drained by the body\'s lymphatic system.',
    'This completely noninvasive treatment involves no anesthesia, incisions, or downtime. All procedures are comfortable, painless, and safe. Ultrasonic cavitation is highly useful for body sculpting because it targets localized fat pockets on the abdomen, outer thighs, hips, buttocks, back, upper arms, and chin.',
    'Our technology can reach fat cells up to 4 cm under the skin, eliminating even the most stubborn tissue. After a quick session, patients may immediately return to their daily routine with no restrictions. This treatment provides natural-looking results by removing fat cells while leaving other tissues intact. Ultrasonic cavitation can also help reduce sagging skin and make it look tighter.'
  ]},
  {title:'Radiofrequency (RF)',body:[
    'The Body Sculpt Fast Track® technique uses a special RF device to stimulate collagen production and cell turnover in the skin. The RF device emits electromagnetic waves to heat the deeper skin layer, creating micro-injuries that activate the body’s natural healing process. As new collagen fibers form, skin regains strength, flexibility, and shape. Fine lines and wrinkles are smoothed, and loose tissue becomes firmer.',
    'Our RF procedure treats excess skin on the face and the rest of the body. It can tighten cellulite and reduce the circumference of thighs and arms. RF treatment is safe for all skin types and tones, and no downtime is required after sessions. It is a perfect procedure for a lower body lift.'
  ]}
];
const recovery=['using compression garments','gentle massaging','drinking more water','avoiding sun exposure','applying recommended ointments'];
const candidates=['Individuals looking to reduce localized fatty deposits or cellulite','Those seeking to enhance body curves','People aiming to firm loose skin or reduce the appearance of stretch marks','Older adults who want to contour areas that have lost tone','Patients who are not eligible or do not want to undergo surgery'];
const benefits=[
  {icon:'Mask-group.png',title:'Removes Stubborn Body Fat',body:'Our body contouring treatment is highly effective at removing localized fat pockets that are resistant to diet and exercise. Fat-dissolving injections target and destroy fat cells in love handles, back bulges, bra rolls, and other areas. Once this stubborn tissue is eliminated, it cannot regrow. Therefore, patients receive long-lasting improvements in specific problem spots.'},
  {icon:'Mask-group-1.png',title:'Great Alternative to Body Contouring Surgery',body:'The results of Body Sculpt Fast Track® are comparable to plastic surgery procedures, such as liposuction and tummy tuck. However, our treatment does not involve serious risks and long recovery. It can achieve impressive results without anesthesia, incisions, or extended downtime required for surgery.'},
  {icon:'Mask-group-2.png',title:'Enhances Body Curves',body:'The multi-faceted approach of using fat reduction combined with skin tightening allows Dr. Parikh to refine the patient\'s body curves. Ultrasonic cavitation removes deeper fat, while radiofrequency technology tightens loose skin. Patients can achieve a more contoured, hourglass figure.'},
  {icon:'Mask-group-4.png',title:'Reduces the Appearance of Cellulite & Stretch Marks',body:'Our treatment also reduces imperfections in skin texture and tone. The RF procedure rejuvenates the surface layer, making cellulite less noticeable. It firms and plumps areas with stretch marks, decreasing their visible depressions and restoring a youthful appearance.'}
];
const faqs=[
  {q:'What\'s included in the Body Sculpt Fast Track treatment?',a:'This treatment combines fat-dissolving injections, ultrasonic cavitation, and radiofrequency skin tightening in one comprehensive session.'},
  {q:'How many sessions are needed for noticeable results?',a:'Multiple sessions are typically recommended for the best results — your provider will determine a specific plan for you during your consultation.'},
  {q:'Is there any downtime?',a:'There\'s little to no downtime. You may notice mild bruising, swelling, or tenderness after the injections, and slight warmth or redness after the radiofrequency portion that resolves within a few hours.'},
  {q:'Can it help reduce cellulite?',a:'Yes. The radiofrequency component helps smooth skin texture, reducing the appearance of both cellulite and stretch marks.'},
  {q:'How does it compare to surgical body contouring?',a:'Body Sculpt Fast Track® delivers results comparable to procedures like liposuction or a tummy tuck, but without anesthesia, incisions, or the extended recovery time that comes with surgery.'}
];
function Mark(){return <img className="bc-check" src="/images/body/check.svg" alt="" width={26} height={24}/>;}

export default function BodyContouring(){
  const [step,setStep]=useState(0);
  const [faq,setFaq]=useState(0);
  const [card,setCard]=useState(0);
  const [cardStep,setCardStep]=useState(50);
  useEffect(()=>{
    const apply=()=>{setCardStep(window.innerWidth<=700?100:50);};
    apply();
    window.addEventListener('resize',apply);
    return()=>window.removeEventListener('resize',apply);
  },[]);
  const cardMax=Math.max(0,benefits.length-Math.round(100/cardStep));
  return <SiteFrame>
    <section className="bc-hero">
      <div className="bc-hero-copy">
        <h1>Body Contouring in Chicago, IL</h1>
        <p>Patients in Chicago can experience the next level of body contouring with our Body Sculpt Fast Track® technique. It combines fat-dissolving injections, ultrasonic cavitation, and radiofrequency technology. This powerful blend reduces fat and tightens the skin, providing significant results in just a few sessions. Dr. Parikh created this technique to give patients a non-invasive, comfortable way to lose extra pounds and make their bodies look fit and beautiful.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <section className="bc-consult">
      <div className="bc-film">
        <video src={VIDEO} poster={POSTER} playsInline controls preload="metadata" aria-label="Body contouring consultation"/>
      </div>
      <h2>Consultation &amp; Preparation for Body Contouring</h2>
      <div className="bc-band">
        <p>Before undergoing Body Sculpt Fast Track®, patients should schedule a consultation with Dr. Parikh. During this meeting, she evaluates the patient's medical history, discusses their goals and expectations, performs a physical exam of the problem areas, and determines if they are a good candidate. Dr. Parikh also explains how the procedure works and develops a customized treatment plan.</p>
      </div>
    </section>

    <section className="bc-procedure">
      <div className="bc-procedure-copy">
        <h2 className="bc-h">Our Body Contouring Procedure</h2>
        <div className="bc-acc">
          {procedures.map((item,i)=><article className={step===i?'on':''} key={item.title}>
            <button type="button" onClick={()=>setStep(step===i?-1:i)} aria-expanded={step===i}>
              <span>{item.title}</span>
              <ChevronDown size={30}/>
            </button>
            {step===i&&<div className="bc-acc-body">{item.body.map(text=><p key={text.slice(0,24)}>{text}</p>)}</div>}
          </article>)}
        </div>
      </div>
    </section>

    <section className="bc-recovery">
      <Image src="/images/body/recovery-after-body-contouring.webp" alt="Recovery after body contouring" width={535} height={886}/>
      <div>
        <h2 className="bc-h">Recovery After Body Contouring</h2>
        <p>The Body Sculpt Fast Track® technique requires little to no downtime. After fat-dissolving injections, patients may feel mild bruising, swelling, numbness, and tenderness around the treated sites. These side effects typically resolve within a few days.</p>
        <p>After radiofrequency (RF) skin tightening , patients might experience slight redness for several hours. The skin may also feel warm or tightened. These are normal reactions that show that RF stimulated new collagen production. No recovery or downtime is needed so patients can immediately return to their daily activities.</p>
        <p>Dr. Parikh recommends following all at-home care instructions for the best body contouring results. This may include:</p>
        <ul>{recovery.map(item=><li key={item}><Mark/><span>{item}</span></li>)}</ul>
        <p>With our body contouring procedures, patients start looking better in a short time. However, multiple sessions are necessary to achieve the best outcomes. Therefore, patients must follow the treatment plan and attend all appointments.</p>
      </div>
    </section>

    <section className="bc-gallery">
      <h2 className="bc-h">view our before &amp; after gallery</h2>
      <Image src="/images/body/Group-732.png" alt="" width={215} height={215}/>
      <Image src="/images/body/body-contouring-before-after.webp" alt="Body contouring before and after" width={447} height={426}/>
    </section>

    <section className="bc-candidates">
      <Image src="/images/body/candidates-for-body-contouring.webp" alt="Candidates for body contouring" width={498} height={578}/>
      <div>
        <h2 className="bc-h">Candidates for Body Contouring</h2>
        <p>Our Body Sculpt Fast Track® treatment is appropriate for many people. Here are the typical candidates who can benefit from the procedure:</p>
        <ul>{candidates.map(item=><li key={item}><Mark/><span>{item}</span></li>)}</ul>
        <p>Factors like the treatment area, amount of correction desired, and medical history play a role in determining whether the patient will benefit from Body Sculpt Fast Track®.</p>
      </div>
    </section>

    <section className="bc-benefits">
      <h2>Benefits of Body Sculpt Fast Track®</h2>
      <div className="bc-benefit-scroller">
        <button type="button" className="ig-arrow prev" aria-label="Previous benefits" onClick={()=>setCard(n=>Math.max(0,n-1))}><ChevronLeft size={28}/></button>
        <div className="bc-benefit-viewport"><div className="bc-benefit-track" style={{transform:'translateX(-'+card*cardStep+'%)'}}>{benefits.map(item=><article key={item.title}>
          <img src={'/images/body/'+item.icon} alt=""/>
          <h3>{item.title}</h3>
          <img className="bc-line" src="/images/body/Line-14.png" alt=""/>
          <p>{item.body}</p>
        </article>)}</div></div>
        <button type="button" className="ig-arrow next" aria-label="Next benefits" onClick={()=>setCard(n=>Math.min(cardMax,n+1))}><ChevronRight size={28}/></button>
      </div>
    </section>

    <section className="bc-cost">
      <div className="bc-cost-copy">
        <h2 className="bc-h">Cost of Body Contouring in Chicago, IL</h2>
        <p>Body contouring costs in Chicago, IL, range from $2,000 - $5,000 depending on the extent and type of procedure. Less complex treatments, such as upper arm contouring or thigh lifts, typically cost between $3,000 and $8,000. More advanced operations like a full body lift may require a higher fee. Therefore, in terms of the prices for surgical body contouring, Chicago is a rather expensive city. However, our center can offer a great alternative to save costs and receive excellent results.</p>
        <p>Patients should schedule a consultation with Dr. Parikh to get an accurate price quote for their body contouring plan. We also offer Cherry financing to make our procedures more affordable and easier to manage.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Explore Financing Options</a>
      </div>
      <Image className="bc-cost-photo" src="/images/body/cost-of-body-contouring-in-chicago-il.webp" alt="Cost of body contouring in Chicago" width={651} height={811}/>
    </section>

    <section className="bc-different">
      <div>
        <h2 className="bc-h">What Makes us Different From Others?</h2>
        <p>Laser Skin &amp; Wellness Center specializes in non-invasive cosmetic treatments. Under the direction of Dr. Shermi Parikh, our center aims to enhance natural beauty through personalized care that caters to each patient's unique needs. We offer the latest body contouring treatments to achieve impressive results without surgery, incisions, and stress. Our patients can improve their figures and enjoy the process because it is comfortable, safe, and effective.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <Image src="/images/body/what-makes-us-different-from-others.webp" alt="What makes us different" width={514} height={447}/>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><Image src="/images/Group-64.png" alt="" width={191} height={162}/></a>
      </div>
      <Image className="bc-dream-photo" src="/images/body/dream.webp" alt="Non-invasive body contouring results" width={800} height={667}/>
    </section>

    <section className="bc-faq faqs">
      <h2>Frequently Asked Questions (FAQs)</h2>
      <div className="faq-list">
        {faqs.map((item,i)=><article className={faq===i?'faq on':'faq'} key={item.q}>
          <button type="button" onClick={()=>setFaq(faq===i?-1:i)} aria-expanded={faq===i}>
            <span>{item.q}</span>
            <span className="faq-icon">{faq===i?<ChevronUp size={16}/>:<ChevronRight size={16}/>}</span>
          </button>
          {faq===i&&<p>{item.a}</p>}
        </article>)}
      </div>
    </section>
  </SiteFrame>;
}
