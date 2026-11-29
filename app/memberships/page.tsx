'use client';
import {useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';

const tiers:{
  id:string;
  name:string;
  price:string;
  term:string;
  blurb:string;
  items:{text:string; sub?:boolean}[];
}[]=[
  {
    id:'essentials',
    name:'Essentials',
    price:'$99',
    term:'6-Month Commitment',
    blurb:'A simple, flexible option for predictable savings on core treatments. Ideal for maintaining injectables and wellness services, with credits you can bank.',
    items:[
      {text:'$2 off Tox'},
      {text:'10% off dermal filler and Radiesse'},
      {text:'10% off retail and supplements'},
      {text:'10% off plasma biostimulator'},
      {text:'Pre-pay bonus: two months free with annual payment'},
      {text:'Bankable credits'}
    ]
  },
  {
    id:'platinum',
    name:'Platinum',
    price:'$149',
    term:'6-Month Commitment',
    blurb:'',
    items:[
      {text:'$2 off Tox'},
      {text:'10% off dermal filler and Radiesse'},
      {text:'10% off retail and supplements'},
      {text:'10% off plasma biostimulator'},
      {text:'Pre-pay bonus: two months free with annual payment'},
      {text:'10% off laser and skin services'},
      {text:'10% off Liquid BBL'},
      {text:'One monthly session of Laser Toning ($250 value)'}
    ]
  },
  {
    id:'elite',
    name:'Elite',
    price:'$199',
    term:'12-Month Commitment',
    blurb:'The highest level of access, monthly services, and priority scheduling. Ideal for year-round skin, laser, and wellness care.',
    items:[
      {text:'All benefits from the Platinum membership'},
      {text:'One monthly service, your choice:'},
      {text:'IM wellness injection', sub:true},
      {text:'Small laser hair removal area', sub:true},
      {text:'Chemical peel', sub:true},
      {text:'Signature facial', sub:true},
      {text:'Priority booking'},
      {text:'Early access to new services and events'},
      {text:'Pre-pay bonus: two months free with annual payment'}
    ]
  }
];

const faqs:[string,string][]=[
  ['What is included in the Laser Skin Membership?','Three tiers: Essentials at $99 a month, Platinum at $149 a month, and Elite at $199 a month. Each tier discounts injectables, laser and skin treatments, retail, and plasma biostimulators, and adds member-only perks.'],
  ['Can I cancel at any time?','Essentials and Platinum require 6 months. Elite requires 12 months. After that term, the membership continues month to month and can be cancelled with 30 days’ written notice.'],
  ['What is the difference between the tiers?','Essentials ($99 a month, 6 months) includes $2 off Tox, 10% off dermal filler and Radiesse, retail and supplements, and plasma biostimulator. Platinum ($149 a month, 6 months) adds 10% off laser and skin services, 10% off Liquid BBL, and one monthly Laser Toning session, a $250 value. Elite ($199 a month, 12 months) adds one monthly service of your choice — an IM wellness injection, a small laser hair removal area, a chemical peel, or a signature facial — plus priority booking and early access to new services and events.'],
  ['Do credits roll over or expire?','Unused monthly credits do not roll over. They expire at the end of each membership month.'],
  ['Is there a discount for paying annually?','Yes. Every tier includes two months free when the year is paid in advance.']
];

function Stamp(){
  return <a className="mb-stamp" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="mb-ring" d="M38,96 A62,62 0 0,1 162,96"/></defs>
      <text fill="#fff" fontFamily="Karla, Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.4">
        <textPath href="#mb-ring">BOOK YOUR CONSULTATION</textPath>
      </text>
      <path d="M72 118 H128 M114 106 L128 118 L114 130" fill="none" stroke="#fff" strokeWidth="2"/>
    </svg>
  </a>;
}

export default function MembershipPage(){
  const [faq,setFaq]=useState(0);
  return <SiteFrame>
    <section className="mb-hero">
      <div>
        <h1>Laser Skin Membership</h1>
        <p>Ongoing access to advanced skin, laser, and wellness care.</p>
      </div>
    </section>

    <section className="mb-about" id="about">
      <h2>What Is the Laser Skin Membership?</h2>
      <p>A monthly program for steady access to high-value treatments, preferred pricing, and member benefits.</p>
    </section>

    <section className="mb-levels" id="levels">
      <h2>Our Membership Levels</h2>
      <nav className="mb-tabs">
        {tiers.map(tier=><a key={tier.id} href={'#'+tier.id}>{tier.name}</a>)}
      </nav>
      <div className="mb-grid">{tiers.map(tier=><article className="mb-card" id={tier.id} key={tier.id}>
        <div className={'mb-head '+tier.id}>
          <h3>{tier.name}</h3>
          <p className="mb-price"><strong>{tier.price}</strong> / month</p>
          <p className="mb-term">{tier.term}</p>
          {tier.blurb?<p className="mb-blurb">{tier.blurb}</p>:null}
          <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Join {tier.name}</a>
        </div>
        <ul>{tier.items.map(item=><li className={item.sub?'sub':''} key={item.text}>{item.text}</li>)}</ul>
      </article>)}</div>
    </section>

    <section className="fl-faq faqs" id="faq">
      <h2>Frequently Asked Questions <span>(FAQs)</span></h2>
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

    <section className="mb-close">
      <div>
        <h2>Get Your Dream Results with Non-Invasive Treatments</h2>
        <Stamp/>
      </div>
      <img src="/images/mb/close.webp" alt=""/>
    </section>
  </SiteFrame>;
}
