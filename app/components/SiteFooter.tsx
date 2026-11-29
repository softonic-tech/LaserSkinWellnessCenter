'use client';
import Image from 'next/image';
import {useState} from 'react';
import {ChevronDown,Facebook,Instagram,Mail,MapPin,Phone} from 'lucide-react';

const MAP='https://maps.app.goo.gl/f7nUQFUEGY6ff5R46';
const IG='https://www.instagram.com/laserskinandwellnesscenter/';
const hours=[['Monday','Closed'],['Tuesday','09:00 am - 4:00 pm'],['Wednesday','09:00 am - 4:00 pm'],['Thursday','09:00 am - 4:00 pm'],['Friday','09:00 am - 3:00 pm'],['Saturday','08:00 am - 1:00 pm'],['Sunday','Closed']];

export default function SiteFooter(){
  const [fold,setFold]=useState('');
  const toggle=(key:string)=>setFold(fold===key?'':key);
  return (
    <footer id="contact" className="site-footer">
      <a className="footer-map" href={MAP} target="_blank" rel="noopener noreferrer" aria-label="Open Laser Skin and Wellness Center on Google Maps"/>
      <div className="footer-panel">
        <div className="footer-brand">
          <Image src="/images/Laser-Logo-footer.webp" alt="Laser Skin and Wellness Center" width={276} height={58}/>
          <div className="footer-social">
            <a href="https://www.facebook.com/skinwellnessclinicil" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18}/></a>
            <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18}/></a>
          </div>
        </div>
        <div className="footer-info">
          <div className="footer-contacts">
            <div className={fold==='contact'?'footer-fold on':'footer-fold'}>
              <button type="button" className="fold-toggle" aria-expanded={fold==='contact'} onClick={()=>toggle('contact')}><span>Contacts</span><ChevronDown size={18}/></button>
              <div className="fold-body">
                <a className="fold-line" href="tel:+13129726236"><Phone size={16}/><span><small>Phone</small>312-972-6236</span></a>
                <a className="fold-line" href="mailto:laserskinwellness99@gmail.com"><Mail size={16}/><span><small>Email</small>laserskinwellness99@<wbr/>gmail.com</span></a>
              </div>
            </div>
            <div className={fold==='address'?'footer-fold on':'footer-fold'}>
              <button type="button" className="fold-toggle" aria-expanded={fold==='address'} onClick={()=>toggle('address')}><span>Address</span><ChevronDown size={18}/></button>
              <div className="fold-body">
                <a className="fold-line" href={MAP} target="_blank" rel="noopener noreferrer"><MapPin size={16}/><span><small>Visit</small>2454 E. Dempster St, Suite 305<br/>Des Plaines, IL 60016</span></a>
              </div>
            </div>
          </div>
          <div className={fold==='hours'?'footer-hours footer-fold on':'footer-hours footer-fold'}>
            <button type="button" className="fold-toggle" aria-expanded={fold==='hours'} onClick={()=>toggle('hours')}><span>Office Hours</span><ChevronDown size={18}/></button>
            <ul className="fold-body">{hours.map(([day,time])=><li key={day}><span>{day}</span><span>{time}</span></li>)}</ul>
          </div>
        </div>
        <a className="footer-bbb" href="https://www.bbb.org/us/il/des-plaines/profile/medical-spa/laser-skin-and-wellness-center-0654-1000102996" target="_blank" rel="noopener noreferrer"><Image src="/images/Better-Business.png" alt="Better Business Bureau Certified" width={230} height={60}/></a>
        <div className="footer-legal">
          <nav>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/accessibility">Accessibility</a>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
          </nav>
          <p className="footer-copy">© {new Date().getFullYear()} Laser Skin &amp; Wellness Center. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
