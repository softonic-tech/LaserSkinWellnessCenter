'use client';
import {Fragment,useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const VIDEO='https://wp-assets.pilotpractice.com/laserskinwellnesscenter.com/2024/06/WhatsApp-Video-2024-06-18-at-2.31.55-PM.m2.av1.mp4';
const POSTER='https://wp-assets.pilotpractice.com/laserskinwellnesscenter.com/2024/06/WhatsApp-Video-2024-06-18-at-2.31.55-PM.poster.jpg';
const prep=[
  'Dr. Parikh evaluates the patient\'s medical history, medications, diet, and lifestyle to make sure that the treatment will be safe and effective.',
  'The doctor determines the number of sessions and selects body regions that should be targeted with body sculpting.',
  'Dr. Parikh explains what to expect during and after treatments regarding sensation, results, and proper aftercare.'
];
const steps=[
  {num:'Group-627.png',title:'Patient Positioning',lead:'The patient lies down on a treatment bed, and the target body area is expose.',more:'Dr. Parikh assists in choosing the best position to make the procedure as comfortable as possible.'},
  {num:'Group-625.png',title:'Device Application',lead:'The Body sculpting device is applied directly to the skin in',more:'the treatment area. It delivers focused electromagnetic energy to that zone. Dr. Parikh puts a special gel between the device and the skin to improve conduction.'},
  {num:'Group-629.png',title:'Muscle Contractions',lead:'Body sculpting causes powerful supramaximal muscle',more:'contractions during a 30-minute session. This intense activity increases energy demands in the surrounding areas, which may lead to some fat burning. Overall, the contractions are intense but do not involve serious discomfort.'},
  {num:'04.png',title:'Treatment Plan',lead:'In most cases, 4 Body sculpting treatments are performed over',more:'2-4 weeks, spaced at least 2 days apart for the best results. More sessions can be scheduled for continued muscle building during 3-6 month.'}
];
const candidates=[
  {icon:'people-with-stubborn-body-fat.png',title:'People With Stubborn Body Fat',lead:'Body sculpting helps to reduce fat surrounding the muscles in the abdomen, buttocks, and other body',more:'parts. Supramaximal contractions break down and eliminate nearly 19% of fat cells in the targeted areas. Therefore, it is a great treatment for people looking to eliminate small pockets of stubborn body fat. The only requirement is that the patient must have a stable weight to preserve the results of this therapy.'},
  {icon:'people-who-want-muscle-definition.png',title:'People Who Want Muscle Definition',lead:'In addition to fat reduction, Body sculpting builds muscle tone. The intense contractions it',more:'causes essentially perform the equivalent of thousands of crunches or squats per 30-minute session. People who want to achieve more defined abs or perkier, rounded buttocks can benefit from these muscle-building effects. This treatment works when regular core workouts have failed to show results.'},
  {icon:'athletes.png',title:'Athletes Looking to Enhance Performance',lead:'Because it strengthens muscles, Body sculpting can enhance athletic ability. The increased power it provides in the',more:'core and glutes may improve performance in various sports, such as golf, tennis, and cycling. The muscle gains happen quickly, which is a great advantage. For competitive athletes looking for an edge, body sculpting offers significant tissue growth without exercise.'}
];
const blocks=[
  {icon:'Mask-group-92.png',title:'Pregnancy',body:'Body sculpting treatment is not recommended for pregnant women. The magnetic fields and muscular contractions induced by body sculpting have unknown effects on a developing fetus. As a precaution, pregnant women must postpone this treatment until after childbirth.'},
  {icon:'Mask-group-93.png',title:'Cardiac Devices',body:'People with pacemakers, defibrillators, or other implanted electronic devices should not undergo this procedure. The strong magnetic field created by body sculpting could potentially interfere with or disrupt these tools. Patients need clearance from their cardiologist confirming the safety of Body sculpting for their specific device prior to starting treatment.'},
  {icon:'Mask-group-94.png',title:'Metal Implants',body:'The magnetic field used in body sculpting can heat metal implants and affect their function. People with surgical screws, plates, or joint replacements should not use body sculpting unless explicitly cleared by their surgeon. Tattooed eyeliner or permanent makeup may also contain traces of metal and be contraindicated.'},
  {icon:'Mask-group-95.png',title:'Cancer',body:'Those with active or previous cancer must be cautious with body sculpting. Though research is limited, the magnetic energy could theoretically increase circulation and blood flow to tumors. Patients should consult their oncologist before considering body sculpting treatment.'}
];
const benefits=[
  {title:'Burns Fat Cells',body:'Body sculpting uses high-intensity focused electromagnetic energy to induce powerful muscle contractions. This causes the body to burn fat cells to fuel tissue growth. Research shows that body sculpting can eliminate up to 19% of excess fat in a treated area after 4 sessions.'},
  {title:'Builds Muscle Tone',body:'The powerful activity triggered by body sculpting increases muscle tissue and tone in the abdomen, buttocks, and other areas. With thousands of supramaximal contractions per session, body sculpting stimulates muscle growth in ways that exercise alone often cannot match. The result is a visibly firmer and more toned physique.'},
  {title:'Safer Than Cosmetic Surgery',body:'Unlike liposuction and other surgical procedures, body sculpting is entirely non-invasive. It requires no anesthesia, incisions, or recovery time. The treatment sessions have no major side effects or health risks. This makes body sculpting a safer alternative for those looking to contour and tighten trouble spots without plastic surgeons. We do not need stressful and risky procedures, such as fat transfer or tummy tuck, to achieve stunning results. There are better alternatives to plastic surgery.'},
  {title:'Fast, Noticeable Results',body:'Patients see results quickly with body sculpting. Clinical studies show noticeable improvement in muscle tone after just four sessions. The final contours continue to improve over the 3-6 months following the full treatment course as the body removes dead fat cells. For those who want sculpting without surgery, body sculpting can be a highly effective procedure.'}
];
const factors=['the doctor and medical spa','any discounts or packages available','whether body sculpting is combined with other body contouring procedures'];
const faqs=[
  {q:'How soon will I see results?',a:'Results build gradually over the weeks following your treatment series as the body responds to the muscle-building and fat-burning effects.'},
  {q:'Is body sculpting painful?',a:'No anesthesia is required. Patients remain awake throughout and may feel intense muscle contractions, but the treatment is generally well tolerated.'},
  {q:'How is it different from liposuction?',a:'Body sculpting is completely non-invasive — it uses focused electromagnetic energy to contract muscles and burn fat, with no incisions, anesthesia, or downtime, unlike surgical liposuction.'},
  {q:'Who should avoid this treatment?',a:'Body sculpting isn’t recommended for pregnant patients, those with pacemakers, defibrillators, or other implanted electronic devices, people with certain metal implants, or patients with active or prior cancer without clearance from their oncologist.'},
  {q:'How many sessions are typically recommended?',a:'Most treatment plans include 4 sessions, spaced 2 to 3 days apart.'}
];

export default function BodySculpting(){
  const [faq,setFaq]=useState(0);
  const [openStep,setOpenStep]=useState(-1);
  const [openCard,setOpenCard]=useState(-1);
  return <SiteFrame>
    <section className="bs-hero">
      <div className="bs-hero-grid">
      <div className="bs-hero-copy">
        <h1>Body Sculpting in Chicago, IL</h1>
        <p>Laser Skin and Wellness Center in Chicago offers Body Sculpting, an innovative treatment that builds muscle and sculpts the body. The procedure uses focused electromagnetic energy to contract muscles with very high intensity. After just 4 sessions, people see visible results that boost their confidence. Our experienced medical team, led by Dr. Shermi Parikh, customizes each treatment plan to meet the patient’s unique goals and vision of beauty. As a safer alternative to liposuction, body sculpting brings noticeable, long-lasting improvements without surgery or downtime.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      </div>
    </section>

    <section className="bs-what" id="what">
      <div className="bs-what-head">
        <div className="bs-what-spacer"/>
        <h2>What is Body Sculpting?</h2>
      </div>
      <div className="bs-what-row">
        <div className="bs-film">
          <video src={VIDEO} poster={POSTER} playsInline controls preload="metadata" aria-label="What is body sculpting"/>
        </div>
        <p>Body sculpting uses a non-invasive body contouring device that uses high-intensity focused electromagnetic (HIFEM) energy to stimulate muscle contractions. The main goal of this treatment is to build muscle and sculpt the figure. During a body sculpting session, the device is applied to the target area, where it delivers pulses to strengthen the tissue. The entire procedure lasts nearly 30 minutes. Patients usually undergo 4 sessions spaced a few days apart to achieve the best results. Body sculpting can be used to treat multiple areas, including the abdomen, flanks, buttocks, arms, thighs, and calves.</p>
      </div>
    </section>

    <section className="bs-consult" id="consult">
      <div className="bs-consult-copy">
        <h2>Consultation &amp; Preparation for body sculpting</h2>
        <p>The first step is to schedule a consultation with Dr. Parikh to determine if it is an appropriate procedure for the patient’s needs and goals. Here is what happens during the appointment:</p>
        <ul>{prep.map(item=><li key={item}><img src="/images/sculpt/Group-4.png" alt=""/><span>{item}</span></li>)}</ul>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book your Consultation</a>
      </div>
      <img className="bs-consult-photo" src="/images/sculpt/preparation-for-body-sculpting.webp" alt="Preparation for body sculpting"/>
    </section>

    <section className="bs-treat" id="procedure">
      <div className="bs-treat-head">
        <h2>Body Sculpting Treatment</h2>
        <p>Body sculpting is performed without anesthesia or sedation. Patients remain awake and alert throughout the procedure. Some minor discomfort may be felt during treatment.</p>
      </div>
      <div className="bs-steps">{steps.map((item,i)=><Fragment key={item.title}>
        {i>0&&<img className="bs-step-div" src="/images/sculpt/Group-60-2.png" alt=""/>}
        <article className="bs-step">
          <div className="bs-num"><img src={'/images/sculpt/'+item.num} alt=""/></div>
          <h3>{item.title}</h3>
          <p>{item.lead}{openStep===i?' ': <span>…</span>}{openStep===i&&item.more}</p>
          <button type="button" onClick={()=>setOpenStep(openStep===i?-1:i)}>{openStep===i?'Read less':'Read more'}</button>
        </article>
      </Fragment>)}</div>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book your Consultation</a>
    </section>

    <section className="bs-recovery">
      <div>
        <h2>Recovery After Body Contouring Procedures</h2>
        <p>The recovery period after a body sculpting procedure is relatively quick. Patients may experience some mild soreness, swelling, redness, or bruising around the treated area for 1-2 days. It is recommended to avoid strenuous physical tasks during this time. Most people return to normal activities the next day with little downtime or disruption to their regular schedule. They feel ready to work out again within 2-3 days.</p>
        <p>Staying well hydrated before and after body sculpting sessions helps to minimize side effects. Results develop over several weeks as the treatment progresses. With minimal symptoms and downtime, body sculpting can fit into most lifestyles.</p>
      </div>
      <img src="/images/sculpt/recovery-after-body-contouring-procedures.webp" alt="Recovery after body sculpting"/>
    </section>

    <section className="bs-candidates">
      <h2>Candidates for Body Sculpting</h2>
      <div className="bs-card-grid">{candidates.map((item,i)=><article key={item.title}>
        <img src={'/images/sculpt/'+item.icon} alt=""/>
        <img className="bs-line" src="/images/sculpt/Line-10.png" alt=""/>
        <h3>{item.title}</h3>
        <p>{item.lead}{openCard===i?' ': <span>…</span>}{openCard===i&&item.more}</p>
        <button type="button" onClick={()=>setOpenCard(openCard===i?-1:i)}>{openCard===i?'Read less':'Read more'}</button>
      </article>)}</div>
    </section>

    <section className="bs-contra">
      <img src="/images/sculpt/contraindications-for-body-sculpting.webp" alt="Contraindications for body sculpting"/>
      <div>
        <h2>Contraindications for Body sculpting</h2>
        {blocks.map(item=><article key={item.title}>
          <img src={'/images/sculpt/'+item.icon} alt=""/>
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </article>)}
      </div>
    </section>

    <section className="bs-benefits">
      <h2>Benefits of Body Sculpting Treatments</h2>
      <div className="bs-benefit-grid">{benefits.map((item,i)=><article key={item.title}>
        <span>{String(i+1).padStart(2,'0')}</span>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
      </article>)}</div>
    </section>

    <section className="bs-cost" id="cost">
      <div className="bs-cost-copy">
        <h2>Cost of body sculpting Treatment in Chicago, IL</h2>
        <p>The cost of body sculpting in Chicago, IL, ranges from $750 to $1,500 per session. The number of recommended procedures is usually four, spaced 2-3 days apart, so the total price for a full body sculpting therapy typically falls between $3,000 and $6,000. Factors that influence the per-session cost include:</p>
        <ul>{factors.map(item=><li key={item}>{item}</li>)}</ul>
        <p>In Chicago, body sculpting is becoming increasingly popular as the overall cosmetic industry grows. Therefore, some practices offer discounted rates if patients purchase 4-6 sessions upfront as part of a body sculpting package. At Laser Skin and Wellness Center, patients can find the most favorable conditions for body sculpting in the city. Although body sculpting is not covered by insurance, we offer financing plans to help people break down the overall payment into smaller parts. With visible muscle-building results after just four 30-minute sessions, many patients find body sculpting a worthwhile investment.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Explore Financing Options</a>
      </div>
    </section>

    <section className="bs-different">
      <div>
        <h2>What Makes Our Treatment Different From Others?</h2>
        <p>Laser Skin and Wellness Center has an expert team dedicated to providing the best care and results with non-invasive treatments. The center was founded by Dr. Shermi Parikh, who has over 20 years of experience in dermatology and aesthetic medicine. Her philosophy focuses on enhancing natural beauty through personalized care tailored to each patient&apos;s unique needs. Our team also includes a skilled nurse injector, medical aesthetician, and client coordinator who ensures that every person receives friendly, seamless service from consultation to follow-up appointments.</p>
        <p>We aim to treat the whole person, so our center provides a full spectrum of care besides body sculpting. Dr. Parikh and her team offer chemical peels, spa services, laser treatments, and guidance on a healthy diet. We help people get rid of loose skin, stubborn fat, and poor skin texture. At Laser Skin and Wellness Center, each patient can address all of their concerns in a safe, welcoming environment.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/sculpt/what-makes-our-treatment-different-from-others.webp" alt="What makes our treatment different"/>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-invasive treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
      <img className="bc-dream-photo" src="/images/sculpt/get-your-dream-results-with-non-invasive-treatments.webp" alt=""/>
    </section>

    <section className="bs-faq faqs">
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
