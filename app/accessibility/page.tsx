'use client';
import LegalPage, {type LegalPart} from '../components/LegalPage';

const parts:LegalPart[]=[
  {kind:'h2', text:'General'},
  {kind:'p', text:'Laser Skin & Wellness Center works to keep its services accessible to people with disabilities. The center has invested in making this website easier to use, with the belief that every person has the right to live with dignity, equality, comfort, and independence.'},
  {kind:'h2', text:'Accessibility on This Website'},
  {kind:'p', text:'Laser Skin & Wellness Center makes available an accessibility menu powered by a dedicated accessibility service. The software helps the site improve its compliance with the Web Content Accessibility Guidelines (WCAG 2.0).'},
  {kind:'h2', text:'Enabling the Accessibility Menu'},
  {kind:'p', text:"The accessibility menu opens from the menu icon at the corner of the page. After you open it, wait a moment for the menu to load in full."},
  {kind:'h2', text:'Disclaimer'},
  {kind:'p', text:'Laser Skin & Wellness Center continues to improve the accessibility of its site and services. Seamless use for people with disabilities is a shared obligation.'},
  {kind:'p', text:'Some content may not yet meet the strictest accessibility standards. That can happen when the right technical solution has not yet been identified.'},
  {kind:'h2', text:'Here for You'},
  {kind:'p', text:'If any page, widget, or service on this website is difficult to use, contact the center during business hours. The team will help.'},
  {kind:'h2', text:'Contacting Us'},
  {kind:'p', text:'To report a problem, ask a question, or request assistance, contact Laser Skin & Wellness Center:'},
  {kind:'p', text:<>Phone: <a href="tel:+13129726236">312-972-6236</a></>},
  {kind:'p', text:<>Email: <a href="mailto:laserskinwellness99@gmail.com">laserskinwellness99@gmail.com</a></>},
  {kind:'p', text:'2454 E. Dempster St, Suite 305, Des Plaines, IL 60016'}
];

export default function AccessibilityPage(){
  return <LegalPage title="Accessibility" parts={parts}/>;
}
