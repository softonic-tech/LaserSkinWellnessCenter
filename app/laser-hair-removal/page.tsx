'use client';
import {useEffect,useState} from 'react';
import Image from 'next/image';
import {ChevronDown,ChevronLeft,ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const toc=[
  ['what','What Is Laser Hair Removal?'],
  ['technology','Why Is Cultera CoolGlide the Best Technology for Laser Hair Removal?'],
  ['consult','Consultation & Preparation for Laser Hair Removal'],
  ['procedure','Laser Hair Removal Procedure'],
  ['recovery','Recovery After Laser Hair Removal Treatment'],
  ['candidates','Candidates for Laser Hair Removal Treatments'],
  ['benefits','Benefits of CoolGlide Laser Hair Removal'],
  ['cost','Cost of Laser Hair Removal'],
  ['different','What Makes Our Laser Hair Removal Different From Others?']
];
const steps=[
  {title:'Preparation',body:'Our aesthetician applies a cold gel to cool the skin’s surface and maximize comfort. If the skin is very sensitive, we may use a topical anesthetic. The patient is also provided a safety eyewear to protect their eyes from the bright laser light.'},
  {title:'Laser Treatment of Unwanted Hair',body:'The aesthetician presses the CoolGlide handpiece against the skin in the treatment area. It produces a gentle beam of light that travels through the skin and is absorbed by the pigment inside the hair follicles. The energy converts to heat, effectively damaging the follicle so it cannot produce more hair. Most patients report minimal discomfort, which is often described as a snap of a rubber band or warmth from a stone massage. The advanced cooling technology in our laser protects the skin surface for optimal safety. The procedure is repeated until the full area has been covered.'},
  {title:'Post-Treatment',body:'The gel is wiped off the treatment zone. We also apply a soothing lotion or aloe vera to hydrate the area and minimize side effects.'}
];
const candidates=[
  {icon:'icon-skin.png',title:'Any Skin Tone',body:'The CoolGlide laser used in our practice works well on all skin tones, from fair to dark brown. It uses a longer wavelength that allows for safe and effective treatment across the entire spectrum of skin pigmentation.'},
  {icon:'icon-growth.png',title:'Active Hair Growth',body:'Laser hair removal works best on hair that is actively growing. CoolGlide disables the follicle to prevent future hair production. Areas with hair in the active growth phase will have faster results with fewer treatments. The process works progressively over several sessions to catch follicles at the right stage.'},
  {icon:'icon-location.png',title:'Location of Hair',body:'Laser technology can remove unwanted hair from almost anywhere on the body. The most common places are the legs, arms, underarms, and bikini zone. Laser works well for large areas with thick hair growth. Smaller treatment sites may require precision and special device configurations.'},
  {icon:'icon-commitment.png',title:'Commitment to Treatments',body:'Most patients require between 2 and 6 laser treatment sessions for optimal hair removal. That means making a commitment to come in at the recommended intervals over several months. Maintenance sessions may be needed periodically to catch newly growing hairs. The total number of treatments depends on hair type and treatment area.'},
  {icon:'icon-health.png',title:'Skin Health',body:'Healthy skin without infections, open wounds, moles, and other lesions yields the best outcome. Patients should not tan or wax their skin for some time before the procedure because it may cause burns and irritation. We also recommend staying out of the sun before a laser session. Our aesthetician will evaluate the skin before determining if this procedure is suitable.'}
];
const benefits=[
  {title:'Treats All Hair and Skin Types',body:'A 1,064-nm laser wavelength, paired with a range of energy settings, allows us to eliminate hair growth on any skin type, tone, or complexion. This advantage makes the procedure appropriate for all patients.'},
  {title:'Incredible Speed',body:'CoolGlide’s large 10-millimeter spot size and up to 10-hertz repetition rate results in quick, comfortable treatment. Small areas, like the upper lip, take less than 1 minute. Full legs may be covered in 30 minutes or less. We can treat multiple body areas in a single efficient session.'},
  {title:'High Comfort',body:'The advanced cooling system protects skin from discomfort during treatment, while an enhanced beam profile minimizes missed spots for maximum effectiveness. Our specialists carefully modulate laser energy for a relaxing, gentle experience.'},
  {title:'One of the Best Lasers for Permanent Hair Reduction',body:'Because we have the right laser technology and expertise to personalize and optimize every facet of treatment, most patients enjoy permanent hair reduction in 6 sessions. They get the freedom from ingrown hairs, redness, and irritation from shaving and waxing. We aim to help every person feel more confident in clothing and swimsuits with sleek, smooth skin!'}
];
const reviews=[
  {name:'Anila Sulo',text:'If you’re looking for laser hair removal I highly suggest Laser Skin and Wellness! The staff is super helpful and friendly. They make you feel so welcomed. I’m still in the middle of the treatment and I can tell the difference already. The machine that they use is the top notch technology. Carolyn is amazing! She takes her time to make sure you are comfortable. An effective treatment and reasonable price! Love this place!'},
  {name:'Sylvia Reyes',text:'I had been thinking about having laser hair removal for several years. Top concerns were cost and effectiveness. After research into to the differences between lasers that most places use and the ones here, it seems to be huge. There is virtually zero pain(slight pinch). After one session, there was a noticeable difference.'},
  {name:'Taylor S',text:'I receive laser hair removal on my lip and my chin and the laser is phenomenal after one session I’ve noticed a major reduction in hair growth compared to other lasers I’ve used in the past. Carolyn was my medical aesthetician. She’s excellent to work with, absolutely lovely, and knowledgeable.'},
  {name:'Ronda Majeran',text:'Before booking my appointment for laser, I booked a facial with the esthetician Carolyn. My facial was great, super hydrating and relaxing. I finally booked my laser appointment and was so impressed with Dr. Parikh, she was really friendly and professional. I let her know that I was nervous about the pain, she assured me that it would not be that bad and actually let me test the laser a little.'},
  {name:'Isaura Islas',text:'Love the staff at Laser Skin and Wellness Center! They have helped me every step of the way from my weightloss journey-Yes, they have the NewWave weightloss program and it works wonders😊- to feeling and looking better. Highly recommend their body contouring and laser hair removal service. I have been with them ever since I found them on Instagram, about a year ago or so. Great team to get services from.'},
  {name:'Mary Sulo',text:'I definitely recommend this place. The people are so nice and make you feel comfortable. I was so scared to get any type of laser hair removal but after getting my legs, armpits, and brazilian lasered, I can say I was scared for nothing. The treatment doesn’t hurt and I’m already seeing great results after 3 sessions.'},
  {name:'Jennifer LaDuke',text:'I have been very impressed with the laser hair removal process. I have noticed a significant improvement. The hair is growing back much more slowly and there is less of it.'}
];
const faqs=[
  {q:'How many sessions are needed for permanent hair reduction?',a:'Most patients need 2 to 6 sessions, spaced 5 to 8 weeks apart, with significant, long-lasting improvement typically seen after 6 treatments.'},
  {q:'Does laser hair removal hurt?',a:'Our CoolGlide laser includes advanced cooling technology for comfort, and most patients describe the sensation as a mild pinch rather than painful.'},
  {q:'Can laser hair removal work on all skin tones?',a:'Yes. Our Cutera CoolGlide laser is FDA-approved to safely and effectively treat all skin tones, from fair to dark brown.'},
  {q:'How should I prepare for a session?',a:'Shave the treatment area and cleanse the skin beforehand, and avoid sun exposure or tanning for 4 to 6 weeks prior to your appointment.'},
  {q:'Is laser hair removal truly permanent?',a:'Laser hair removal provides permanent hair reduction rather than permanent removal of every hair. Most patients enjoy long-lasting, significantly reduced hair growth after a full series of treatments, with occasional maintenance sessions as needed.'}
];

export default function LaserHairRemoval(){
  const [step,setStep]=useState(0);
  const [faq,setFaq]=useState(0);
  const [card,setCard]=useState(0);
  const [cardStep,setCardStep]=useState(50);
  const [rev,setRev]=useState(0);
  const [revStep,setRevStep]=useState(78);
  useEffect(()=>{
    const apply=()=>{const w=window.innerWidth;setCardStep(w<=767?100:50);setRevStep(w<=767?100:78);};
    apply();
    window.addEventListener('resize',apply);
    return()=>window.removeEventListener('resize',apply);
  },[]);
  const cardMax=Math.max(0,candidates.length-Math.round(100/cardStep));
  return <SiteFrame>
    <section className="lhr-hero">
      <div className="lhr-hero-copy">
        <h1>Laser Hair Removal in Chicago, IL | Coolglide Laser</h1>
        <p>Laser Skin and Wellness Center in Chicago offers laser hair removal treatment with Cutera CoolGlide. This technology effectively and permanently reduces hair growth without damaging surrounding tissues or causing infections. CoolGlide laser works on all skin types and has a strong safety record. Our patients can finally experience smooth, hair-free skin and feel more confident in any clothing.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <section className="lhr-toc">
      <div className="lhr-wrap">
        <h2><span>table</span> of contents</h2>
        <div className="lhr-toc-list">
          {toc.map(([id,label])=><a key={id} href={'#'+id}><span>{label}</span><ChevronRight size={16}/></a>)}
        </div>
      </div>
    </section>

    <section id="what" className="lhr-split">
      <Image src="/images/laser/about.webp" alt="About laser hair removal" width={720} height={900}/>
      <div className="lhr-copy">
        <h2 className="lhr-h">What Is Laser Hair Removal?</h2>
        <p>Laser hair removal is a popular cosmetic procedure that uses a concentrated beam of light to eliminate unwanted hair. The laser targets the pigment in the hair follicle (root) to damage it and prevent future growth. It is applied to the area of unwanted hair during several appointments that typically last 15-30 minutes each. Procedures are scheduled 5-8 weeks apart to catch hair in the active growth phase. After 6 treatments, most patients see significant and permanent improvements.</p>
        <p>This procedure works best for people with dark, coarse hair. Lasers can also target light-colored fine hair, but the results will be less impressive due to the lack of contrast with the surrounding skin. Laser hair removal is usually performed on terminal (coarse) hair on the legs, arms, underarms, bikini zone, chest, back, and shoulders.</p>
      </div>
    </section>

    <section id="technology" className="lhr-split lhr-tint lhr-flip">
      <div className="lhr-copy">
        <h2 className="lhr-h">Why Is Cultera CoolGlide the Best Technology for Laser Hair Removal?</h2>
        <p>Cutera CoolGlide laser utilizes a clinically proven, 1,064-nanometer wavelength that allows deeper penetration to precisely target hair follicles below the skin surface. It is the first FDA-approved device that can treat all skin types.</p>
        <p>CoolGlide incorporates advanced cooling technology to protect the upper layers of skin while our specially designed handpiece delivers laser energy to tissues below. This device also features an adjustable spot size to increase or decrease the area covered by the laser beam.</p>
      </div>
      <Image src="/images/laser/coolglide.webp" alt="Cutera CoolGlide laser technology" width={720} height={640}/>
    </section>

    <section id="consult" className="lhr-split">
      <Image src="/images/laser/consult.webp" alt="Consultation for laser hair removal" width={720} height={640}/>
      <div className="lhr-copy">
        <h2 className="lhr-h">Consultation &amp; Preparation for Laser Hair Removal</h2>
        <p>Preparation is an important part of the laser hair removal process. The first step is to schedule a consultation with Dr. Parikh. During this appointment, we will assess the patient’s skin type, hair color, and treatment area to determine if they are a good candidate.</p>
        <p>Before the procedure, hair in the target zone should be shaved and the skin cleansed thoroughly. Patients must avoid sun exposure and tanning for 4-6 weeks beforehand. Knowing what to expect and following all pre-treatment recommendations helps to ensure safe and effective laser hair removal.</p>
      </div>
    </section>

    <section id="procedure" className="lhr-split lhr-procedure">
      <div className="lhr-copy">
        <h2 className="lhr-h">Laser Hair Removal Procedure</h2>
        <div className="bc-acc">
          {steps.map((item,i)=><article className={step===i?'on':''} key={item.title}>
            <button type="button" onClick={()=>setStep(step===i?-1:i)} aria-expanded={step===i}>
              <span>{item.title}</span>
              <ChevronDown size={30}/>
            </button>
            {step===i&&<div className="bc-acc-body"><p>{item.body}</p></div>}
          </article>)}
        </div>
      </div>
      <Image src="/images/laser/procedure.webp" alt="Laser hair removal procedure" width={640} height={760}/>
    </section>

    <section id="recovery" className="lhr-recovery">
      <div className="lhr-recovery-copy">
        <h2>Recovery After Laser Hair Removal Treatment</h2>
        <p>Immediately after the procedure, some minor redness or swelling may occur, which typically resolves within a few hours. Ice packs, aloe vera gel, and over-the-counter pain medication can relieve discomfort. The dead hair falls out over the next 1-2 weeks. Patients should avoid sun exposure while the skin heals.</p>
      </div>
    </section>

    <section id="candidates" className="lhr-candidates">
      <div className="lhr-wrap">
        <h2>Candidates for Laser Hair Removal Treatments</h2>
        <p className="lhr-lead">Unwanted body hair causes distress and is often difficult to manage. Shaving and waxing provide only temporary relief and can lead to irritating bumps, redness, and ingrown hairs. Millions of people have this issue and are good candidates for laser treatment. Here are the main requirements:</p>
        <div className="lhr-card-scroller">
          <button type="button" className="ig-arrow prev" aria-label="Previous candidates" onClick={()=>setCard(n=>Math.max(0,n-1))}><ChevronLeft size={22}/></button>
          <div className="lhr-card-viewport"><div className="lhr-card-track" style={{transform:'translateX(-'+card*cardStep+'%)'}}>{candidates.map(item=><article key={item.title}>
            <img src={'/images/laser/'+item.icon} alt=""/>
            <h3>{item.title}</h3>
            <span className="lhr-line"/>
            <p>{item.body}</p>
          </article>)}</div></div>
          <button type="button" className="ig-arrow next" aria-label="Next candidates" onClick={()=>setCard(n=>Math.min(cardMax,n+1))}><ChevronRight size={22}/></button>
        </div>
      </div>
    </section>

    <section id="benefits" className="lhr-benefits">
      <div className="lhr-wrap lhr-benefits-row">
        <div>
          <h2>Benefits of CoolGlide Laser Hair Removal</h2>
          <p className="lhr-lead">CoolGlide is one of the most reliable and safe lasers for hair removal. It caused a breakthrough in the cosmetic field, making this procedure more effective and accessible. Here are some of the main benefits of our laser hair removal:</p>
          <div className="lhr-benefit-list">
            {benefits.map(item=><article key={item.title}>
              <img src="/images/laser/check.png" alt=""/>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>)}
          </div>
        </div>
        <div id="cost" className="lhr-cost">
          <h2>Cost of Laser Hair<br/>Removal</h2>
          <p>Laser hair removal cost in Chicago varies from <b>$150 to $450 per session</b>. The price depends on the size of the area being treated and the number of procedures needed. Places like the upper lip require less time than larger zones, such as the legs or back. Depending on the area, patients need 2-6 sessions to achieve the desired results. Other important factors include the <b>density of the hair and its growth cycle</b>. People with coarse, dense hair may need more treatments to remove it successfully.</p>
          <p>During a consultation at our center, Dr. Parikh evaluates the patient’s condition and recommends a customized treatment plan. She provides an exact price quote for the recommended number of procedures based on the location(s) being treated and hair type. We also offer Cherry financing to make our body treatments more affordable and convenient.</p>
          <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Explore Financing Options</a>
        </div>
      </div>
    </section>

    <section id="different" className="lhr-split lhr-tint lhr-different">
      <div className="lhr-copy">
        <h2 className="lhr-h50">What Makes Our Laser Hair Removal Different From Others?</h2>
        <p>Laser Skin and Wellness Center is an ideal choice for laser hair removal because we can safely treat all skin types. Dr. Parikh and her professional team use reliable, FDA-approved technology to enhance natural beauty. To make laser hair removal safe, we customize all procedures and use the best practices. Patients receive personalized care tailored to their unique needs in a friendly and comfortable environment. Our laser treatments and other cosmetic procedures make people look and feel their best!</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <Image src="/images/laser/different.webp" alt="What makes our laser hair removal different" width={640} height={630}/>
    </section>

    <section className="lhr-reviews">
      <h2>What Our Customers Are Saying</h2>
      <img className="lhr-stars" src="/images/laser/stars.png" alt=""/>
      <img className="lhr-review-line" src="/images/laser/review-line.webp" alt=""/>
      <div className="lhr-review-scroller">
        <button type="button" className="ig-arrow prev" aria-label="Previous review" onClick={()=>setRev(n=>Math.max(0,n-1))}><ChevronLeft size={28}/></button>
        <div className="lhr-review-viewport"><div className="lhr-review-track" style={{transform:'translateX(-'+rev*revStep+'%)'}}>{reviews.map(item=><article key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
        </article>)}</div></div>
        <button type="button" className="ig-arrow next" aria-label="Next review" onClick={()=>setRev(n=>Math.min(reviews.length-1,n+1))}><ChevronRight size={28}/></button>
      </div>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><Image src="/images/Group-64.png" alt="" width={191} height={162}/></a>
      </div>
      <Image className="bc-dream-photo" src="/images/body/dream.webp" alt="Non-invasive treatment results" width={800} height={667}/>
    </section>

    <section className="lhr-faq faqs">
      <h2>Frequently Asked Questions <span>(FAQs)</span></h2>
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
