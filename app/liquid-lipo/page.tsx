'use client';
import {useEffect,useState} from 'react';
import {ChevronLeft,ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='https://laserskinwellnesscenter.com/financing/';

const steps=[
  {icon:'step1.png',title:'Preparation',ghost:false,body:'During a consultation, Dr. Parikh or a member of her team reviews the patient\'s medical history to make sure that this treatment is suitable for their needs. She or a member of her team cleans the target area to ensure that it is free from oils, lotions, or any other substances that could interfere with the treatment.'},
  {icon:'step2.png',title:'Injections',ghost:true,body:'Deoxycholic acid is injected into the pockets of fat, such as those in the inner and outer thighs or abdomen. We use a maximum of 20 mL per session, which is usually enough to cover 2 to 3 areas on the body.'},
  {icon:'step3.png',title:'Absorption and Dissolution of Fat Cells',ghost:false,body:'After the injections, we utilize ultrasonic cavitation to further break apart the fat cells.'},
  {icon:'step4.png',title:'Completion',ghost:false,body:'The patient receives instructions on how to care for the treated area after the procedure. Follow-up appointments are also scheduled for subsequent sessions if needed.'}
];
const avoid=[
  {text:'Pregnant or breastfeeding',tone:'purple'},
  {text:'Undergoing cancer treatment',tone:'dark'},
  {text:'Unable to drink 2 liters of water due to fluid restrictions',tone:'purple'}
];
const benefits=[
  {icon:'b1.png',title:'Non-invasive and non-surgical'},
  {icon:'b2.png',title:'Little to no recovery time needed'},
  {icon:'b3.png',title:'No anesthesia required'},
  {icon:'b4.png',title:'More affordable compared to liposuction'},
  {icon:'b5.png',title:'Removes fat without damage to other tissues'},
  {icon:'b6.png',title:'Can treat small, localized fat deposits'},
  {icon:'b7.png',title:'Comfortable sessions with no pain'},
  {icon:'b8.png',title:'Enhances body contours and makes the skin smoother'},
  {icon:'b9.png',title:'No scarring'},
  {icon:'b10.png',title:'Can be used on many areas of the body'},
  {icon:'b11.png',title:'One of the safest ways to get rid of unwanted fat tissue'}
];
const faqs=[
  {q:'How many sessions of Liquid Lipo are needed to see results?',a:'Many patients notice a difference after a single session, though the number of sessions needed depends on the treatment area and your goals.'},
  {q:'Is Liquid Lipo safe?',a:'Yes. Liquid Lipo uses deoxycholic acid and is one of the safest non-surgical fat-reduction treatments, with no incisions, anesthesia, or downtime.'},
  {q:'What\'s the difference between Liquid Lipo and traditional liposuction?',a:'Liquid Lipo is a non-invasive treatment with no incisions, anesthesia, or downtime — the body naturally processes and eliminates dissolved fat.'},
  {q:'How much fat can Liquid Lipo remove per session?',a:'We use up to 20 mL of product per session, which typically covers 2 to 3 areas of the body. Most clients notice at least a few inches lost.'},
  {q:'What side effects should I expect after Liquid Lipo?',a:'Mild bruising, swelling, numbness, or tenderness at the injection site is common and typically resolves within a few days. Staying well hydrated supports recovery.'}
];

export default function LiquidLipo(){
  const [faq,setFaq]=useState(0);
  const [benefit,setBenefit]=useState(0);
  const [per,setPer]=useState(4);
  const [slideAnim,setSlideAnim]=useState(true);
  const benefitSlides=[...benefits,...benefits.slice(0,4)];
  useEffect(()=>{
    const apply=()=>setPer(window.innerWidth<=767?1:window.innerWidth<=1024?2:4);
    apply();
    window.addEventListener('resize',apply);
    return ()=>window.removeEventListener('resize',apply);
  },[]);
  useEffect(()=>{setBenefit(0);},[per]);
  useEffect(()=>{
    if(benefit!==benefits.length) return;
    const id=window.setTimeout(()=>{
      setSlideAnim(false);
      setBenefit(0);
      requestAnimationFrame(()=>requestAnimationFrame(()=>setSlideAnim(true)));
    },480);
    return ()=>window.clearTimeout(id);
  },[benefit]);
  const showPrev=()=>{
    if(benefit===0){
      setSlideAnim(false);
      setBenefit(benefits.length);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        setSlideAnim(true);
        setBenefit(benefits.length-1);
      }));
      return;
    }
    setSlideAnim(true);
    setBenefit(i=>i-1);
  };
  const showNext=()=>{
    setSlideAnim(true);
    setBenefit(i=>i+1);
  };
  return <SiteFrame>
    <section className="ll-hero">
      <div className="ll-hero-copy">
        <h1>Liquid Lipo | Non-Surgical Liposuction in Chicago, IL</h1>
        <p>Laser Skin and Wellness Center in Chicago, IL, offers Liquid Lipo, a revolutionary treatment that dissolves fat cells and removes them from the body naturally. We use a leading product that provides excellent results without surgery or downtime. With over 20 years of experience, Dr. Parikh and her skilled staff provide advanced <a href="/body-contouring">body contouring</a> treatments that are tailored to each patient&apos;s unique needs and aesthetic goals.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/lipo/hero.webp" alt="Liquid Lipo body contouring in Chicago"/>
    </section>

    <section className="ll-what">
      <div className="ll-what-head">
        <div/>
        <h2>What is Liquid Lipo?</h2>
      </div>
      <div className="ll-what-band">
        <div className="ll-what-video">
          <iframe src="https://player.vimeo.com/video/986896257?h=e7a6b352bd" title="Liquid Lipo" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/>
        </div>
        <div className="ll-what-copy">
          <p>Liquid Lipo® is an innovative injectable that dissolves fat cells without surgery. It contains deoxycholic acid, which is injected into fat pockets. The product destroys fat cell membranes, causing the fat cells to break down. The body then naturally processes and eliminates the destroyed cells through its lymphatic system over the following weeks.</p>
          <p>Laser Skin and Wellness Center is the only med spa in Chicago that offers this innovative treatment. We use the leading product that was tested by 3,000 individuals in 2018-2020 and is now the <strong>gold standard</strong> for Liquid Lipo. The amount of fat reduction differs, but the majority of our clients notice at least a few inches lost after treatment. It may not always show until several days after the procedure.</p>
          <p>Liquid Lipo should not be confused with Water Lipo, which is an invasive technique that requires incisions and anesthesia. Such surgical treatments are much more stressful and risky. Liquid Lipo is a convenient alternative that requires no downtime and provides <strong>excellent results</strong>.</p>
        </div>
      </div>
    </section>

    <section className="ll-steps">
      <h2>Liquid Lipo Procedure</h2>
      <div className="ll-step-grid">
        {steps.map(step=><article key={step.title}>
          <div className={step.ghost?'ll-step-card ghost':'ll-step-card'}>
            <img src={'/images/lipo/'+step.icon} alt=""/>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </article>)}
      </div>
    </section>

    <section className="ll-after">
      <h2>Liquid Lipo Aftercare</h2>
      <p>The key to this treatment is hydration. We recommend drinking at least 2 liters of water after the procedure. Adequate liquid intake is essential, but so are diet and exercise. Alcohol is not allowed for 2 days after the treatment to make sure that the body detoxifies properly.</p>
    </section>

    <section className="ll-gallery">
      <h2><span>Liquid Lipo</span> Before &amp; After</h2>
      <div className="ll-gallery-row">
        <button className="ll-gallery-nav prev" type="button" aria-label="Previous"><ChevronLeft size={18}/></button>
        <img src="/images/lipo/ba1.webp" alt="Liquid Lipo before and after"/>
        <img src="/images/lipo/ba2.webp" alt="Liquid Lipo before and after"/>
        <button className="ll-gallery-nav next" type="button" aria-label="Next"><ChevronRight size={18}/></button>
      </div>
    </section>

    <section className="ll-fit">
      <div className="ll-fit-copy">
        <h2>Candidates for Liquid Lipo</h2>
        <p>This procedure is versatile, so most adult patients can benefit from it. However, Liquid Lipo is not used for people who are</p>
        <ul>
          {avoid.map(item=><li className={item.tone} key={item.text}>
            <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true"><path d="M2 1.6 L10.2 9 L2 16.4" fill="none" stroke="#8248D6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>{item.text}</span>
          </li>)}
        </ul>
        <p className="ll-fit-note">Patients with autoimmune disorders may experience a slight dip in immune response due to the detox effect of the fat loss. They may be more prone to coughs and colds for a day or so after treatment.</p>
      </div>
    </section>

    <section className="ll-benefits">
      <h2>Benefits of Liquid Lipo</h2>
      <p>Liquid Lipo is becoming increasingly popular as an innovative fat removal treatment. Without the risks and extended downtime of surgical procedures, it offers an appealing alternative for those looking to lose fat. Here are the main benefits of Liquid Lipo:</p>
      <div className="ll-benefit-viewport" style={{['--per' as string]:per}}>
        <div className="ll-benefit-track" style={{transform:`translateX(calc(${-benefit} * 100cqw / ${per}))`,transition:slideAnim?'transform .45s ease':'none'}}>
          {benefitSlides.map((item,i)=><article key={item.title+i}>
            <div className="ll-benefit-card">
              <img src={'/images/lipo/'+item.icon} alt=""/>
              <h3>{item.title}</h3>
            </div>
          </article>)}
        </div>
      </div>
      <div className="ll-benefit-nav">
        <button type="button" aria-label="Previous benefits" onClick={showPrev}><ChevronLeft size={18}/></button>
        <button type="button" aria-label="Next benefits" onClick={showNext}><ChevronRight size={18}/></button>
      </div>
    </section>

    <section className="ll-cost">
      <div>
        <h2>Cost of Liquid Lipo<br/>in Chicago</h2>
        <p>The cost of injectable Liquid Lipo treatment in Chicago, IL, ranges from <strong>$400 - $600</strong> per visit. The final price depends on the extent of the treated area and the number of sessions. To get the best Liquid Lipo, Chicago residents should schedule a consultation with Dr. Parikh in our comfortable med spa. We will provide an accurate cost estimate and offer various financing options.</p>
        <a className="bc-book" href={FINANCE} target="_blank" rel="noopener noreferrer">Explore Financing Options</a>
      </div>
    </section>

    <section className="ll-different">
      <h2>What Makes Our Liquid Lipo Different From<br/>Others?</h2>
      <p>With over two decades of experience in dermatology and aesthetic medicine, Dr. Shermi Parikh and her professional team at Laser Skin and Wellness Center offer cutting-edge body contouring treatments that are tailored to each patient&apos;s unique needs and goals. Our philosophy centers on enhancing natural beauty through personalized care and safe procedures that provide excellent results without significant downtime. We prioritize comfort, convenience, and effectiveness.</p>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-surgical treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>

    <section className="ll-faq faqs">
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
