'use client';
import {useState} from 'react';
import Image from 'next/image';
import {ChevronLeft,ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const GOOGLE='https://www.google.com/maps/place/Laser+Skin+%26+Wellness+Center/@42.0397179,-87.8633288,17z/data=!4m8!3m7!1s0x880fc94674fe4a85:0x8b10eaadecfbce52!8m2!3d42.0397179!4d-87.8633288!9m1!1b1';
const photos=['result-1.webp','result-2.webp','result-3.webp','result-4.webp','result-5.webp','result-6.webp','result-7.webp','result-8.webp'];
const benefits=[
  {icon:'benefit-1.png',title:'Non-Invasive',body:'No surgery, no incisions, and no significant downtime.'},
  {icon:'benefit-2.png',title:'Natural-Looking Results',body:'No surgery, no incisions, and no significant downtime.'},
  {icon:'benefit-3.png',title:'Long-Lasting',body:'No surgery, no incisions, and no significant downtime.'},
  {icon:'benefit-4.png',title:'Quick and Comfortable',body:'No surgery, no incisions, and no significant downtime.'}
];
const steps=[
  {num:'step-1.png',title:'Consultation',body:'Our specialists evaluate your needs and discuss your goals.'},
  {num:'step-3.png',title:'Preparation',body:'The buttocks area is cleansed and numbed for comfort.'},
  {num:'step-4.png',title:'Treatment',body:'Dermal fillers are carefully injected using fine needles to ensure precision.'},
  {num:'step-04.png',title:'Immediate Aftercare',body:'You can resume normal activities with specific aftercare instructions for the best results.'}
];
const reviews=[
  {name:'Meng Y',text:'It has been one month since my liquid BBL and I am amazed at the results. The price is fair compared to other medical spas in Chicagoland areas and you will be very happy with what you pay for. Dr. Parikh and Julie are super friendly and practical about the amount of injections your body can handle at a time.'},
  {name:'Leslie Vazquez',text:'This was my first time getting liquid BBL and the team at Laser skin and wellness was amazing! So kind and helpful every step of the way. The process was very smooth and the results were amazing! The Laser skin and wellness team gave me exactly what I wanted and I will definitely be going back!'},
  {name:'Chloe Langton',text:'The entire staff was amazing and made me feel very comfortable and followed up multiple times! I definitely will continue for future services. Dr. Parikh and the nurse did amazing I love it. Def recommend for the liquid BBL treatment'},
  {name:'Patricia Madrigal',text:'I´ve gotten 2 Liquid BBL and the results never fail me im planning on going back in three months , they are so professional and just a great group of girls i love the vibe , they also check up on you after a couple day . 10/10 recommend .'},
  {name:'Jadde Mcclendon',text:'Liquid Bbl-I had a wonderful experience with Dr. Parikh and her assistant Nancy! They listened to my concerns and I got what I wanted! Very nice teamwork. They also were thorough with their follow up. Would definitely recommend!'},
  {name:'Linda Lucas',text:'Wonderful experience! I had a liquid BBL and everything went very smoothly. Little to no pain, no bruising, very gentle technique. I have had another liquid BBL at another med spa and my experience with Laser Skin & Wellness Center was much better! Everyone was so nice and they are very clean and careful with all their treatments. I would definitely recommend them!'}
];
const faqs=[
  {q:'How long do the results of the Liquid BBL last?',a:'Results typically last between 1 to 3 years, depending on factors like lifestyle and the type of filler used. Periodic touch-ups can maintain the enhancement.'},
  {q:'Is the Liquid BBL procedure painful?',a:'Most clients experience minimal discomfort due to the use of local anesthesia during the procedure. Mild pressure or a pinching sensation may be felt during the injections.'},
  {q:'What is the recovery time after the Liquid BBL?',a:'There is minimal downtime. You can resume normal activities immediately, though we recommend avoiding vigorous exercise for 4-6 weeks. Mild swelling or tenderness at the injection sites usually subsides within a few days.'},
  {q:'Can the Liquid BBL be combined with other treatments?',a:<>Yes, it can be effectively combined with other non-invasive treatments such as <a href="/#treatments">skin tightening</a> to enhance overall results. We can tailor a treatment plan during your consultation.</>},
  {q:'How much does a Liquid BBL cost in Chicago?',a:'Liquid BBL treatments in Chicago typically range from $2,000 to $4,000+, depending on the number of syringes needed to achieve your desired look — your provider will recommend an exact plan during your consultation.'},
  {q:'How many syringes are needed for noticeable results?',a:'The number of syringes varies by patient depending on the amount of lift and volume desired. Most patients need multiple syringes for a noticeable result, and your provider will recommend an exact amount during your consultation.'}
];

export default function LiquidBbl(){
  const [shot,setShot]=useState(0);
  const [faq,setFaq]=useState(0);
  const max=photos.length-1;
  return <SiteFrame>
    <section className="lbbl-hero">
      <div className="lbbl-hero-row">
        <div className="lbbl-hero-copy">
          <h1>Liquid BBL<br/>in Chicago, IL</h1>
          <p>Achieve a fuller, rounder look without surgery!</p>
        </div>
        <a className="lbbl-orbit" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><Image src="/images/Group-64.png" alt="" width={381} height={323}/></a>
        <div className="lbbl-hero-gap" aria-hidden="true"/>
      </div>
    </section>

    <section className="lbbl-about">
      <div className="lbbl-about-inner">
        <div className="lbbl-film">
          <iframe src="https://player.vimeo.com/video/986896725?h=b8f76a0397&title=0&byline=0&portrait=0" title="What is the Liquid BBL?" width={640} height={750} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/>
        </div>
        <div className="lbbl-about-copy">
          <h2>What is the Liquid BBL?</h2>
          <div className="lbbl-about-text">
            <p>The Liquid BBL is a non-surgical butt lift that uses dermal fillers to enhance buttock volume and shape. This quick, minimally invasive treatment provides immediate, natural-looking results with no downtime, lasting 1 to 3 years.</p>
            <a className="lbbl-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book your Consultation</a>
          </div>
        </div>
      </div>
    </section>

    <section className="lbbl-diff">
      <h2>See the Difference</h2>
      <div className="bbl-scroller">
        <button type="button" className="ig-arrow prev" aria-label="Previous results" onClick={()=>setShot(n=>Math.max(0,n-1))}><ChevronLeft size={28}/></button>
        <div className="bbl-viewport"><div className="bbl-track" style={{transform:'translateX(-'+shot*25+'%)'}}>{photos.map(src=><Image key={src} src={'/images/bbl/'+src} alt="Liquid BBL result" width={800} height={700}/>)}</div></div>
        <button type="button" className="ig-arrow next" aria-label="Next results" onClick={()=>setShot(n=>Math.min(max-3,n+1))}><ChevronRight size={28}/></button>
      </div>
    </section>

    <section className="lbbl-benefits">
      <h2>Benefits of the Liquid BBL</h2>
      <div className="lbbl-benefit-row">
        {benefits.map(item=><article key={item.title}>
          <img src={'/images/liquid/'+item.icon} alt=""/>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>)}
      </div>
    </section>

    <section className="bbl-process">
      <h2>How Does it Work?</h2>
      <div className="bbl-steps">
        {steps.flatMap((step,i)=>[
          i>0?<Image key={step.title+'-arrow'} className="bbl-arrow" src="/images/bbl/step-2.png" alt="" width={80} height={27}/>:null,
          <article key={step.title}>
            <Image src={'/images/bbl/'+step.num} alt="" width={120} height={67}/>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ])}
      </div>
      <a className="bbl-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book your Consultation</a>
    </section>

    <section className="lbbl-recovery">
      <div className="lbbl-recovery-copy">
        <h2>Recovery &amp; Aftercare</h2>
        <h3>Maximizing Your Liquid BBL Results:</h3>
        <p><img src="/images/liquid/check.png" alt=""/>Post-Treatment Care: Avoid direct sitting for 24 hours; minimal swelling or tenderness may occur.</p>
        <p><img src="/images/liquid/check.png" alt=""/>Long-Term Care: Tips on maintaining the enhancement, including when to consider touch-up treatments.</p>
      </div>
      <Image className="lbbl-recovery-photo" src="/images/liquid/recovery.webp" alt="Liquid BBL recovery" width={700} height={800}/>
    </section>

    <section className="lbbl-say">
      <h2>What Our Customers Are Saying</h2>
      <div className="lbbl-say-grid">
        {reviews.map(item=><article key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
      <a className="lbbl-book" href={GOOGLE} target="_blank" rel="noopener noreferrer">Read Our Google Reviews</a>
    </section>

    <section className="lbbl-faq faqs">
      <h2>Liquid BBL, the FAQs</h2>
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

    <section className="finance lbbl-finance"><Image src="/images/finan-scaled.webp" alt="" fill sizes="100vw"/><div className="finance-copy"><h2>Treatment Today, Pay later</h2><p>We accept Cherry &amp; CareCredit!</p><a href={BOOK} target="_blank" rel="noopener noreferrer">Explore Financing Options</a></div></section>
  </SiteFrame>;
}
