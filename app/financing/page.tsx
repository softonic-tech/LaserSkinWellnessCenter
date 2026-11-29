'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const CHERRY='https://pay.withcherry.com/laserskinwellnesscenter?utm_source=practice&m=1626';

const perks:[string,string,string][]=[
  ['01','Generous Credit Limits','Qualify for up to $10,000.'],
  ['02','No Hard Credit Inquiry','Applying will not affect your credit score.'],
  ['03','Zero Percent Financing','0% APR options on approved credit.'],
  ['04','Flexible Terms','Regular APRs from 9.99% to 35.99%, with a down payment on some plans.']
];
const steps:[string,string][]=[
  ['Quick Application','The Cherry application takes less than 30 seconds.'],
  ['Soft Credit Check','Cherry runs a soft credit check. Your score stays the same.'],
  ['Immediate Decisions','You see the approval amount and the contract options right away.']
];
const needs=['At least 18 years old','A valid U.S. state driver\'s license','A valid bank-issued debit card'];
const faqs:[string,string][]=[
  ['What financing options are available?','Laser Skin & Wellness Center accepts Cherry and CareCredit. Cherry applications are online and take less than 30 seconds. Ask the front desk about CareCredit at your visit.'],
  ['Will applying affect my credit score?','No. Cherry uses a soft credit check, so applying does not change your credit score.'],
  ['Who is eligible for Cherry financing?','You need to be at least 18, with a valid U.S. state driver\'s license and a valid bank-issued debit card.'],
  ['Can financing be used for any treatment?','Cherry can be used across the non-surgical treatments and programs at the center. Your consultation confirms which plan fits the visit.'],
  ['Is 0% interest financing available?','Yes. 0% APR options are available on approved credit. Other plans range from 9.99% to 35.99% APR, and some include a down payment.']
];

function Stamp(){
  return <a className="fn-stamp" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="fn-ring" d="M38,96 A62,62 0 0,1 162,96"/></defs>
      <text fill="#fff" fontFamily="Karla, Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.4">
        <textPath href="#fn-ring">BOOK YOUR CONSULTATION</textPath>
      </text>
      <path d="M72 118 H128 M114 106 L128 118 L114 130" fill="none" stroke="#fff" strokeWidth="2"/>
    </svg>
  </a>;
}

export default function FinancingPage(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="fn-hero">
      <div className="fn-hero-grid">
        <div>
          <h1>Flexible Financing Options in Chicago, IL</h1>
          <p>Achieve your beauty goals today and pay over time.</p>
        </div>
        <Stamp/>
      </div>
    </section>

    <section className="fn-cherry" id="cherry">
      <h2>Cherry Financing</h2>
      <img src="/images/fin/cherry.png" alt="Cherry"/>
      <p className="fn-lead">Cherry payment plans make health, beauty, and wellness treatment costs easier to manage.</p>
      <ul className="fn-perks">{perks.map(([n,title,copy])=><li key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></li>)}</ul>
    </section>

    <section className="fn-apply" id="apply">
      <div className="fn-apply-head">
        <h2>How to Apply with Cherry</h2>
        <p>Three steps, then a decision you can use at your visit.</p>
      </div>
      <div className="fn-apply-row">
        <div>
          <ol>{steps.map(([title,copy],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
          <a className="bc-book" href={CHERRY} target="_blank" rel="noopener noreferrer">Apply Now</a>
        </div>
        <img src="/images/fin/apply.webp" alt="Patient at Laser Skin and Wellness Center"/>
      </div>
    </section>

    <section className="fn-req" id="requirements">
      <div>
        <h2>Patient Requirements for Cherry</h2>
        <ul>{needs.map(item=><li key={item}>{item}</li>)}</ul>
        <a className="bc-book" href={CHERRY} target="_blank" rel="noopener noreferrer">Apply Now</a>
      </div>
      <img src="/images/fin/requirements.webp" alt=""/>
    </section>

    <section className="fn-policy" id="policy">
      <div>
        <h2>Appointment Policy</h2>
        <p>A credit card may be required to hold your appointment with Dr. Parikh. The card is charged only if you miss the visit.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
      <img src="/images/fin/band.webp" alt=""/>
    </section>

    <section className="fl-faq faqs" id="faq">
      <h2>Financing, the <span>FAQs</span></h2>
      <div className="faq-list">{faqs.map((item,i)=>{
        const on=faq===i;
        return <article className={on?'faq on':'faq'} key={item[0]}>
          <button type="button" onClick={()=>setFaq(on?-1:i)} aria-expanded={on}>
            <span>{item[0]}</span>
            <span className="faq-icon">{on?<ChevronUp size={16}/>:<ChevronRight size={16}/>}</span>
          </button>
          {on&&<p>{item[1]}</p>}
        </article>;
      })}</div>
    </section>
  </SiteFrame>;
}
