'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {Menu,X,ChevronDown,ChevronLeft,ChevronRight,Phone,Facebook,Instagram} from 'lucide-react';
import TreatmentMenu from './TreatmentMenu';
import SiteFooter from './SiteFooter';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const IG='https://www.instagram.com/laserskinandwellnesscenter/';
const igPhotos=['footer-image-1.jpg','footer-image-2.webp','footer-image-3.webp','footer-image-4.jpg','footer-image-5.webp','footer-image-6.webp','footer-image-7.jpg'];

export default function SiteFrame({children}:{children:React.ReactNode}){
  const [mobile,setMobile]=useState(false);
  const [open,setOpen]=useState('');
  
  const igRef=useRef<HTMLDivElement>(null);
  const [igIndex,setIgIndex]=useState(0);
  const [igStep,setIgStep]=useState(290);
  const [igPause,setIgPause]=useState(false);
  const [igAnim,setIgAnim]=useState(true);
  useEffect(()=>{const root=document.documentElement;let frame=0;const apply=()=>{frame=0;if(window.innerWidth<=700){root.style.setProperty('--header-bg','0');root.style.setProperty('--nav-bg','0');return;}const max=root.scrollHeight-window.innerHeight;const y=window.scrollY;root.style.setProperty('--header-bg',max>0?String(Math.min(1,y/(max*0.02))):'1');root.style.setProperty('--nav-bg',max>0?String(Math.min(1,y/(max*0.04))):'1');};const onScroll=()=>{if(!frame)frame=requestAnimationFrame(apply);};apply();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',apply);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',apply);};},[]);
  useEffect(()=>{const measure=()=>{const el=igRef.current;if(!el)return;const w=el.clientWidth;const visible=w<=700?1:w<=1000?3:5;const gap=10;const slide=(w-gap*(visible-1))/visible;el.style.setProperty('--ig-slide',slide+'px');setIgStep(slide+gap);};measure();window.addEventListener('resize',measure);return()=>window.removeEventListener('resize',measure);},[]);
  useEffect(()=>{if(igPause)return;const id=setInterval(()=>setIgIndex(i=>i>=igPhotos.length?igPhotos.length:i+1),5000);return()=>clearInterval(id);},[igPause]);
  useEffect(()=>{if(igIndex<igPhotos.length)return;const t=setTimeout(()=>{setIgAnim(false);setIgIndex(0);requestAnimationFrame(()=>requestAnimationFrame(()=>setIgAnim(true)));},520);return()=>clearTimeout(t);},[igIndex]);
  const igPrev=()=>{if(igIndex<=0){setIgAnim(false);setIgIndex(igPhotos.length);requestAnimationFrame(()=>requestAnimationFrame(()=>{setIgAnim(true);setIgIndex(igPhotos.length-1);}));}else setIgIndex(igIndex-1);};
  const menuHover=(key:string)=>{if(window.innerWidth>1000)setOpen(key);};const menuLeave=()=>{if(window.innerWidth>1000)setOpen('');};const menuToggle=(key:string)=>{if(window.innerWidth>1000)setOpen(key);else setOpen(open===key?'':key);};return <main>
    <header className="header"><div className="navwrap"><a href="/" className="logo" aria-label="Laser Skin and Wellness Center home"><Image src="/images/Laser-Logo.png" alt="Laser Skin and Wellness Center" width={281} height={59} priority /></a><nav className={mobile?'nav open':'nav'}><div className={open==='about'?'navitem on':'navitem'} onMouseEnter={()=>menuHover('about')} onMouseLeave={menuLeave}><button onClick={()=>menuToggle('about')}>About us <ChevronDown size={18}/></button>{open==='about'&&<div className="dropdown"><a href="/meet-our-team" onClick={()=>setMobile(false)}>Meet Our Team</a><a href="/testimonials" onClick={()=>setMobile(false)}>Testimonials</a><a href="/liquid-bbl-vs-surgical-bbl" onClick={()=>setMobile(false)}>Liquid BBL VS Surgical BBL</a></div>}</div><div className={open==='services'?'navitem on':'navitem'} onMouseEnter={()=>menuHover('services')} onMouseLeave={menuLeave}><button onClick={()=>menuToggle('services')}>Signature Treatment <ChevronDown size={18}/></button>{open==='services'&&<TreatmentMenu onNavigate={()=>setMobile(false)}/>}</div><a href="/before-and-after" onClick={()=>setMobile(false)}>Gallery</a><div className={open==='resources'?'navitem on':'navitem'} onMouseEnter={()=>menuHover('resources')} onMouseLeave={menuLeave}><button onClick={()=>menuToggle('resources')}>Resources <ChevronDown size={18}/></button>{open==='resources'&&<div className="dropdown"><a href="/financing" onClick={()=>setMobile(false)}>Financing</a><a href="#contact" onClick={()=>setMobile(false)}>Contact</a><a href="/blog" onClick={()=>setMobile(false)}>Blog</a><a href="/memberships" onClick={()=>setMobile(false)}>Memberships</a><a href="/specials" onClick={()=>setMobile(false)}>Specials</a><a href="/testimonials" onClick={()=>setMobile(false)}>Testimonials</a></div>}</div></nav><div className="navright"><a className="phone" href="tel:+13129726236"><Phone size={15}/> <span>(312) 972-6236</span></a><a className="book" href={BOOK} target="_blank" rel="noopener noreferrer">Book a Consultation</a></div><button className="hamb" onClick={()=>setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button></div></header>
    {children}
    <section className="ig-band"><div className="ig-head"><h2>Check our <span>Instagram</span></h2><a className="ig-btn" href={IG} target="_blank" rel="noopener noreferrer"><Instagram size={15}/>@laserskinandwellnesscenter</a></div><div className="ig-scroller" onMouseEnter={()=>setIgPause(true)} onMouseLeave={()=>setIgPause(false)}><button type="button" className="ig-arrow prev" aria-label="Previous photos" onClick={igPrev}><ChevronLeft size={28}/></button><div className="ig-viewport" ref={igRef}><div className={igAnim?'ig-track anim':'ig-track'} style={{transform:'translateX(-'+igIndex*igStep+'px)'}}>{[...igPhotos,...igPhotos].map((src,i)=><a key={src+i} href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram photo"><Image src={'/images/'+src} alt="" fill sizes="20vw"/></a>)}</div></div><button type="button" className="ig-arrow next" aria-label="Next photos" onClick={()=>setIgIndex(i=>i>=igPhotos.length?igPhotos.length:i+1)}><ChevronRight size={28}/></button></div></section>
    <SiteFooter />
  </main>;
}
