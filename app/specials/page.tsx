'use client';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const reasons:[string,string][]=[
  ['/images/sp/icon-1.png','Non-surgical, minimal downtime treatments'],
  ['/images/sp/icon-2.png','Led by Dr. Parikh and licensed aesthetic staff'],
  ['/images/sp/icon-3.png','Financing options available'],
  ['/images/sp/icon-4.png','Thousands of happy patients'],
  ['/images/sp/icon-5.png','Personalized plans for every body']
];

function Stamp(){
  return <a className="sp-stamp" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="sp-ring" d="M38,96 A62,62 0 0,1 162,96"/></defs>
      <text fill="#fff" fontFamily="Karla, Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.4">
        <textPath href="#sp-ring">BOOK YOUR CONSULTATION</textPath>
      </text>
      <path d="M72 118 H128 M114 106 L128 118 L114 130" fill="none" stroke="#fff" strokeWidth="2"/>
    </svg>
  </a>;
}

export default function SpecialsPage(){
  return <SiteFrame>
    <section className="sp-hero">
      <div>
        <h1>Special treatments<br/>with exclusive pricing</h1>
        <p>Discover our most-requested aesthetic treatments, now at limited-time rates.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Now</a>
      </div>
    </section>

    <section className="sp-intro">
      <p>These seasonal offers help you reach skin and body goals sooner, with visible results, little downtime, and pricing that is only available for a while. Sculpting, smoothing, or rejuvenating, this is the time to book.</p>
      <img src="/images/sp/flyer.webp" alt="August promo: Summer Skin Recovery from $899, Lift and Tighten Transformation $2,495, Fall Wedding Ready $2,995, Liquid BBL $500 off, Full Body Laser Hair Removal $399, four Liquid Lipo injections $1,600, and Bright Eyes Transformation $2,000."/>
    </section>

    <section className="sp-why">
      <h2>Why Patients choose us</h2>
      <p>Every treatment at Laser Skin & Wellness Center is backed by clinical science and delivered by a team of aesthetic experts.</p>
      <ul>{reasons.map(([src,label])=><li key={label}>
        <span className="sp-icon" style={{maskImage:'url('+src+')',WebkitMaskImage:'url('+src+')'}}/>
        <span>{label}</span>
      </li>)}</ul>
    </section>

    <section className="sp-close">
      <div>
        <h2>Don't Miss Out — These Offers Won't Last</h2>
        <p>These rates are exclusive and only available for a limited time. Book now to hold your visit and start the plan.</p>
        <Stamp/>
      </div>
    </section>
  </SiteFrame>;
}
