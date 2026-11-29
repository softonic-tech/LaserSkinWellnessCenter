'use client';
import LegalPage, {type LegalPart} from '../components/LegalPage';

const parts:LegalPart[]=[
  {kind:'h2', text:'Introduction'},
  {kind:'p', text:'These Terms and Conditions outline the rules for using the Laser Skin & Wellness Center website (the "Website"). By accessing this Website, you agree to these terms. If you disagree, do not use the site. Laser Skin & Wellness Center may change these terms at any time, and you agree to the most recent version each time you use the Website. Check the Terms and Conditions each time you visit.'},
  {kind:'h2', text:'Use License'},
  {kind:'p', text:'You are granted a temporary license to download one copy of the materials on the Website for personal, non-commercial viewing only. This license does not permit you to:'},
  {kind:'ul', items:[
    'Modify or copy the materials.',
    'Use the materials for any commercial purpose or for public display.',
    'Attempt to reverse engineer any software contained on the Website.',
    'Remove any copyright or proprietary notations from the materials.',
    'Transfer the materials to another person or "mirror" the materials on any other server.'
  ]},
  {kind:'p', text:'Violating these restrictions may result in termination of your license to use the Website.'},
  {kind:'h2', text:'Content Use Restrictions'},
  {kind:'p', text:'Downloading, redistributing, or using before-and-after photographs from the Website without prior written permission is prohibited. Those photographs are copyrighted and are shown on this site for information only.'},
  {kind:'h2', text:'Disclaimer'},
  {kind:'p', text:'Information on the Website is provided "as is" for general information only. It is not medical advice and is not a substitute for a consultation with a qualified health professional who knows your medical needs. Materials are provided without warranties, express or implied. Laser Skin & Wellness Center disclaims all other warranties, including implied warranties of merchantability or fitness for a particular purpose.'},
  {kind:'h2', text:'Limitations'},
  {kind:'p', text:'Laser Skin & Wellness Center, or its suppliers, is not liable for damages arising from the use of, or inability to use, the materials on the Website. You agree to hold harmless Laser Skin & Wellness Center and its shareholders, officers, directors, and employees from claims arising out of or related to your access or use of this Website, or the information on it or linked from it. That includes claims about content you find obscene, offensive, defamatory, or infringing. Laser Skin & Wellness Center and contributors to the Website are not liable for any decision or action you take in reliance on this information, or for consequential, special, or similar damages, even if advised of the possibility of such damages.'},
  {kind:'h2', text:'Revisions and Errata'},
  {kind:'p', text:'Materials on the Website may include technical, typographical, or photographic errors. Laser Skin & Wellness Center does not warrant that any material is accurate, complete, or current. Materials may change at any time without notice.'},
  {kind:'h2', text:'Governing Law'},
  {kind:'p', text:'Any claim relating to the Website is governed by the laws of Illinois, without regard to conflict-of-law provisions.'},
  {kind:'h2', text:'Hyperlinks'},
  {kind:'p', text:'You may link to the Website from another website if:'},
  {kind:'ul', items:[
    'The link is a text-only link clearly marked "Laser Skin & Wellness Center."',
    'The link points to the URL of the Website and not to other pages within the site.',
    'The appearance, position, and other aspects of the link do not damage or dilute the goodwill associated with the name and trademarks.',
    'The link does not create the false appearance that another entity is associated with or sponsored by Laser Skin & Wellness Center.',
    'The link, when activated, displays the Website full-screen and not inside a frame on the linking website.'
  ]},
  {kind:'p', text:'The center may revoke consent to any link at any time, at its sole discretion.'},
  {kind:'h2', text:'Intellectual Property'},
  {kind:'p', text:'The works of authorship on this Website, including design, text, and images, are owned or licensed by Laser Skin & Wellness Center. They may not be copied, reproduced, transmitted, displayed, performed, distributed, rented, sublicensed, altered, stored, or otherwise used in whole or in part without prior written consent. Users may make temporary copies needed to browse the Website and may print one copy of each page for personal, non-commercial use, provided it does not harm the center\'s reputation.'},
  {kind:'h2', text:'Jurisdiction'},
  {kind:'p', text:'This Website, excluding linked sites, is controlled by Laser Skin & Wellness Center, headquartered in Illinois. It may be accessed from all 50 states and from other countries. By accessing this Website, you agree that the statutes and laws of the State of Illinois, without regard to conflicts of laws, apply to all matters relating to use of this Website. You also agree to the exclusive jurisdiction and venue of the courts of Cook County, Illinois, and the United States District Court for the Northern District of Illinois.'},
  {kind:'h2', text:'No Guarantee and Certifications'},
  {kind:'p', text:'The center works to keep treatment, procedure, and provider information accurate and current. It does not guarantee the completeness, reliability, or accuracy of any representation, including results, success rates, provider credentials, or other claims about treatments or procedures.'},
  {kind:'p', text:'Before-and-after images are illustrative and do not guarantee a similar result. Individual results vary, and no outcome is promised. References to board certifications, affiliations, or credentials reflect information available at the time of publication. Users should confirm medical credentials and board certifications independently before treatment.'},
  {kind:'p', text:'Treatment descriptions, testimonials, and patient experiences reflect individual opinions. They are not medical advice and they are not a guarantee of results. The center is not responsible for errors or omissions about certifications, licensing, or qualifications. Reliance on that information is at the user\'s discretion. Questions about accuracy can be sent directly to the center.'}
];

export default function TermsPage(){
  return <LegalPage title="Terms and Conditions" parts={parts}/>;
}
