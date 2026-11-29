'use client';
import SiteFrame from '../components/SiteFrame';
import data from './cases.json';

const BOOK = 'https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';

type GalleryCase = (typeof data.cases)[number];

const featured = [
  {name: 'Liquid BBL', category: 'liquid-bbl', href: '/before-and-after/body/liquid-bbl', more: 'View More Liquid BBL Cases', slugs: ['case-1', 'case-2']},
  {name: 'Fillers', category: 'fillers', href: '/before-and-after/face/fillers', more: 'View More Filler Cases', slugs: ['case-1', 'case-2']}
];

function Stamp() {
  return <a className="ba-stamp" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="ba-ring" d="M38,96 A62,62 0 0,1 162,96"/></defs>
      <text fill="#fff" fontFamily="Karla, Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.4">
        <textPath href="#ba-ring">BOOK YOUR CONSULTATION</textPath>
      </text>
      <path d="M72 118 H128 M114 106 L128 118 L114 130" fill="none" stroke="#fff" strokeWidth="2"/>
    </svg>
  </a>;
}

function Hero({title, subtitle}:{title:string; subtitle?:string}) {
  return <section className="ba-hero">
    <div className="ba-hero-grid">
      <div/>
      <div>
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      <Stamp/>
    </div>
  </section>;
}

function Refine({active}:{active?:string}) {
  const groups = [
    {label: 'Body', icon: 'body', items: data.categories.filter(item => item.group === 'body')},
    {label: 'Face', icon: 'face', items: data.categories.filter(item => item.group === 'face')}
  ];
  return <aside className="ba-refine">
    <h2>Refine by:</h2>
    {groups.map(group => <div className="ba-group" key={group.label}>
      <div className="ba-group-head"><span className={'ba-icon ' + group.icon} aria-hidden="true"/><strong>{group.label}</strong></div>
      <ul>{group.items.map(item => <li key={item.slug}><a className={active === item.slug ? 'on' : ''} href={'/before-and-after/' + item.group + '/' + item.slug}>{item.name}</a></li>)}</ul>
    </div>)}
  </aside>;
}

function Card({item}:{item:GalleryCase}) {
  const href = '/before-and-after/' + item.group + '/' + item.category + '/' + item.slug;
  return <article className="ba-card">
    <a href={href}><img src={item.image} alt={item.alt || item.title}/></a>
    <h4><a href={href}>{item.title}</a></h4>
    <p>Gender: {item.gender}</p>
    <a className="ba-view" href={href}>View Case</a>
  </article>;
}

export function GalleryHub() {
  return <SiteFrame>
    <Hero title="Before & After" subtitle="Non-Surgical Body and Face Procedures in Chicago, IL"/>
    <section className="ba-board">
      <Refine/>
      <div className="ba-cases">
        <h2>All Cases</h2>
        {featured.map(group => {
          const items = group.slugs.map(slug => data.cases.find(item => item.category === group.category && item.slug === slug)).filter((item): item is GalleryCase => Boolean(item));
          return <div key={group.name}>
            <h3>{group.name}</h3>
            <div className="ba-grid">{items.map(item => <Card key={item.category + item.slug} item={item}/>)}</div>
            <a className="ba-more" href={group.href}>{group.more}</a>
          </div>;
        })}
      </div>
    </section>
  </SiteFrame>;
}

export function GalleryCategory({group, category}:{group:string; category:string}) {
  const cat = data.categories.find(item => item.group === group && item.slug === category);
  const items = data.cases.filter(item => item.group === group && item.category === category);
  if (!cat) return null;
  return <SiteFrame>
    <Hero title={cat.name} subtitle="Non-Surgical Body and Face Procedures in Chicago, IL"/>
    <section className="ba-board">
      <Refine active={cat.slug}/>
      <div className="ba-cases">
        <h2>{cat.name}</h2>
        {items.length ? <div className="ba-grid">{items.map(item => <Card key={item.slug} item={item}/>)}</div> : <p className="ba-empty">No cases are published in this set yet.</p>}
        <a className="ba-back" href="/before-and-after">All cases</a>
      </div>
    </section>
  </SiteFrame>;
}

export function GalleryCase({group, category, slug}:{group:string; category:string; slug:string}) {
  const item = data.cases.find(entry => entry.group === group && entry.category === category && entry.slug === slug);
  const cat = data.categories.find(entry => entry.group === group && entry.slug === category);
  if (!item || !cat) return null;
  return <SiteFrame>
    <section className="ba-detail">
      <a className="ba-back" href={'/before-and-after/' + group + '/' + category}>{cat.name}</a>
      <h1>{item.title}</h1>
      <p>Gender: {item.gender}</p>
      <img src={item.image} alt={item.alt || item.title}/>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>
  </SiteFrame>;
}
