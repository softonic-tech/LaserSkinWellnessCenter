'use client';
import {useState} from 'react';
import {ChevronLeft,ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';
const FINANCE='https://laserskinwellnesscenter.com/financing/';
const FILLERS='https://laserskinwellnesscenter.com/fillers/';

const toc:[string,string][]=[
  ['#what','What Is Botox?'],
  ['#work','How Does Botox Work?'],
  ['#areas','Botox Injections Areas'],
  ['#prep','Consultation & Preparation\nfor Botox Injections'],
  ['#procedure','Botox Injection Procedure'],
  ['#fillers','Add-On Procedure:\nDermal Fillers'],
  ['#recovery','Recovery After Botox'],
  ['#after','Aftercare Tips'],
  ['#fit','Candidates for Botox\nTreatment'],
  ['#benefits','Benefits of Botox'],
  ['#cost','Cost of Botox in Chicago, IL'],
  ['#different','What Makes Us Different\nFrom Others?']
];
const areas=[
  ['Forehead lines','10 to 30 units'],
  ['Glabellar lines (frown lines between the eyebrows)','15 to 25 units'],
  ['Crow’s feet (around the eyes)','5 to 15 units per side'],
  ['Bunny lines (on the nose)','5 to 10 units'],
  ['Upper lip lines','4 to 10 units'],
  ['Masseter muscle (for jaw slimming or teeth grinding)','20 to 30 units per side'],
  ['Neck bands (platysma muscles)','25 to 50 units total'],
  ['Gummy smile','2 to 4 units per side']
];
const steps=[
  ['Skin Preparation','The skin where Botox will be injected is cleaned with an antiseptic to sterilize the area. This helps prevent infection.'],
  ['Numbing Cream (Optional)','We may apply a topical numbing cream to the treatment sites. This helps minimize discomfort from the injections. The cream is left on the skin for 20-30 minutes before the procedure.'],
  ['Marking Injection Sites','Using a skin marker, the provider draws dots in the areas where the injections will be made. This way, we can ensure that the treatment is distributed evenly.'],
  ['Injecting Botox','Using a fine needle, the provider injects tiny amounts of Botox directly into the muscle. Most patients feel minimal pain from this procedure, describing it as pinpricks. The provider may massage the injection site lightly to distribute the Botox.'],
  ['Procedure Complete','Once all the planned areas have been treated, the procedure is complete. No bandaging or specific aftercare is required. Most patients resume normal activities immediately with minimal downtime. The Botox takes effect over the next few days and relaxes the muscles to reduce fine lines and wrinkles.']
];
const FACIALS='https://laserskinwellnesscenter.com/facials/';
const tipCols=[
  [
    'Avoid rubbing or massaging the areas treated with Botox for at least 24 hours after injections.',
    'Stay out of excessive heat or cold for one day, as temperature extremes may affect the results.',
    'Call your doctor if you develop rashes, swelling, redness, pain, temporary eyelid droop, or other abnormal or excessive reactions.'
  ],
  [
    'Do not lie down for 4 hours following the procedure because this can cause the Botox to shift.',
    'Take over-the-counter pain relievers if you experience discomfort, swelling, bruising, or headaches. This is normal.',
    'wait'
  ]
];
const fitLeft=[
  ['Dynamic Wrinkles','Candidates for Botox typically experience dynamic wrinkles, which are lines that form from repeated facial movements, like frowning, squinting, or raising the eyebrows. They are most commonly seen on the forehead, around the eyes (crow’s feet), and between the eyebrows (frown lines). Candidates usually seek Botox to smooth these expression-related lines that may not be as noticeable when the face rests.'],
  ['Over 18 and Under 65','The FDA has approved Botox for cosmetic use in adults between 18 and 65, with most patients seeking treatment in their late 20s to early 60s. While Botox is safe for older individuals, those with more static wrinkles or significant skin laxity may not be ideal candidates. This treatment is less effective on deeper, non-dynamic lines formed due to skin aging rather than muscle activity.'],
  ['Good Overall Health','Patients should be in good overall health, with no severe medical conditions that could complicate treatment. Ideal candidates are free from neuromuscular disorders, such as myasthenia gravis or ALS, which can affect how Botox interacts with the muscles. People with skin infections or inflammation in the treatment area should delay the procedure until these issues are resolved.']
];
const fitRight=[
  ['Non-Pregnant, Non-Breastfeeding','Women who are pregnant or breastfeeding are not considered good candidates. Although there is no conclusive evidence about the use of Botox during this period, we recommend postponing the treatment as a precaution.'],
  ['Realistic Expectations','A good candidate for Botox must have realistic expectations about what the procedure can achieve. Injections do not eliminate wrinkles permanently or provide the same effect as more invasive treatments, such as a facelift. Patients should know that Botox offers temporary muscle relaxation and gradual improvement of fine lines.'],
  ['No Allergies to Botox Ingredients','Candidates should not be allergic to Botox’s ingredients, such as botulinum toxin type A, albumin, or any other component used in the formulation. People who have adverse reactions to these substances must avoid this treatment.']
];
const benefits=[
  ['Smooths Facial Wrinkles','Botox injections contain botulinum toxin, which relaxes muscles under the skin. This smooths out fine lines and wrinkles on the face caused by repetitive expressions. Results are visible within a week after treatment and last up to 4 months for cosmetic uses and 6 months for some medical uses.'],
  ['Prevents New Wrinkles From Forming','Botox can stop new wrinkles from forming by relaxing facial muscles and preventing repetitive contractions. It is often used on forehead lines and crow’s feet around the eyes. Preventing these wrinkles from setting in allows the skin to retain a smoother, more youthful appearance.'],
  ['Non-Surgical','Unlike cosmetic surgery, Botox does not require any incisions or anesthesia. The botulinum toxin is injected directly into facial muscles using a fine needle. Appointments are quick, treatment is relatively painless, and no recovery downtime is needed.'],
  ['No Severe Side Effects','The injections involve minimal disruption to the skin, and the dosage of botulinum toxin is extremely low. Side effects, like bruising, swelling, or headaches, are typically mild and temporary. Botox is considered a minimally invasive way to smooth wrinkles and fine lines on the face.']
];
const shots=['ba1.webp','ba2.webp','ba3.webp','ba4.webp'];
const faqs=[
  {q:'How long does Botox last?',a:'Botox results typically last 3 to 4 months for cosmetic use, with some patients seeing effects last up to 6 months before a touch-up is needed.'},
  {q:'At what age should someone start getting Botox?',a:'There’s no set age — candidates are generally adults between 18 and 65 in good health with realistic expectations. Some people start in their late 20s or 30s to help prevent deeper lines from forming, while others begin later to treat existing wrinkles; it really comes down to individual skin and goals.'},
  {q:'Is Botox safe?',a:'Yes. Botox is a minimally invasive treatment with a strong safety record. Side effects are typically mild and temporary, such as slight bruising or swelling at the injection site.'},
  {q:'How soon will I see results?',a:'Effects typically begin to appear within 3 to 7 days, with full results visible around the two-week mark.'},
  {q:'Can Botox be combined with dermal fillers?',a:'Yes. Botox and dermal fillers are commonly combined — Botox relaxes muscles to smooth dynamic wrinkles, while fillers restore volume and address static lines, together offering more complete facial rejuvenation.'}
];

export default function Botox(){
  const [faq,setFaq]=useState(0);
  const [step,setStep]=useState(-1);
  const [fitL,setFitL]=useState(-1);
  const [fitR,setFitR]=useState(-1);
  const [shot,setShot]=useState(0);
  return <SiteFrame>
    <section className="bx-hero">
      <div>
        <h1>Botox in Chicago, IL</h1>
        <p>Laser Skin and Wellness Center in Chicago offers Botox injections performed by our experienced providers. This treatment relaxes facial muscles to smooth out fine lines and wrinkles caused by repetitive motions. The procedure takes only 10-20 minutes to complete with minimal discomfort. We are experts in achieving natural-looking results, helping people remove dynamic wrinkles and rejuvenate their faces.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <nav className="bx-toc" aria-label="Table of contents">
      <h2><span>Table</span> of Contents</h2>
      <ul>{toc.map(([href,label])=><li key={href}><a href={href}><span>{label.split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</span><i aria-hidden="true"><ChevronRight size={14} strokeWidth={2.5}/></i></a></li>)}</ul>
    </nav>

    <section className="bx-what" id="what">
      <div className="bx-what-head">
        <div/>
        <h2><span>What Is</span> Botox?</h2>
      </div>
      <div className="bx-what-band">
        <img src="/images/botox/about.webp" alt="Botox injection between the eyebrows"/>
        <div>
          <p>Botox is a popular medication derived from a neurotoxin produced by the bacterium <em>Clostridium botulinum</em>. It is injected into muscles with tiny needles to weaken or paralyze them for some time. The effects of Botox treatments typically last 3-6 months. The procedure itself only takes about 10-20 minutes to complete.</p>
          <p>Two main formulations — Botox Cosmetic and simply Botox — are used for <strong>aesthetic and medical treatments.</strong> Botox Cosmetic is injected into facial muscles to address early signs of aging, such as frown lines, crow’s feet, and forehead lines. The second formulation is widely used to treat migraine headaches, excessive sweating, and blepharospasm. This remarkable drug has many applications.</p>
        </div>
      </div>
    </section>

    <section className="bx-work" id="work">
      <h2>How Does Botox Work?</h2>
      <p>Botox contains <strong>botulinum toxin type A</strong>, which blocks signals from the nerves to the muscles. When injected into specific areas, it reduces muscular activity by preventing acetylcholine release. This causes localized paralysis and relaxation of the target muscle. For example, when injected between the eyebrows, Botox can reduce skin wrinkling by limiting muscle contraction in that area. The effects occur within a few days after injections and peak within 1-2 weeks. Muscle activity gradually returns over months as nerve endings regenerate and reconnect with the paralyzed muscle fibers, eventually reversing the effects of Botox. Maintenance procedures are performed to sustain the results over long periods.</p>
    </section>

    <section className="bx-areas" id="areas">
      <img src="/images/botox/areas.webp" alt="Botox injection areas on the face"/>
      <div>
        <h2>Botox Injections <span>Areas</span></h2>
        <p>Botox can be injected in different areas of the face to target facial wrinkles.</p>
        <ul>{areas.map(([name,units])=><li key={name}><strong>{name}:</strong> {units}</li>)}</ul>
      </div>
    </section>

    <section className="bx-prep" id="prep">
      <h2><span>Consultation &amp; Preparation</span> for Botox Injections</h2>
      <p>Before receiving Botox injections, patients should schedule a Botox consultation to determine if this is an appropriate treatment option based on their needs and medical history. During the meeting, our provider evaluates facial muscles and skin to determine the optimal injection sites and dosage to achieve the desired aesthetic goals. In many cases, we can perform the procedure on the same day. However, some patients may need to prepare for the injections. They are advised to avoid blood-thinning medications, supplements, alcohol, and certain facial products for a few days to minimize the risks of bruising and bleeding. On the day of the Botox appointment, patients should arrive with a clean face without makeup or creams applied to the injection site. Such preparation allows the provider to see the facial muscles and mark the treatment zones.</p>
    </section>

    <section className="bx-steps" id="procedure">
      <h2>Botox Injection <span>Procedure</span></h2>
      <div className="bx-steps-row">
        <img src="/images/botox/procedure.webp" alt="Botox injection during treatment"/>
        <div>{steps.map(([title,body],i)=>{
          const on=step===i;
          return <article key={title} className={on?'on':''}>
            <button type="button" onClick={()=>setStep(on?-1:i)} aria-expanded={on}>
              <span>{title}</span>
              <i aria-hidden="true">{on?<ChevronUp size={14} strokeWidth={2.5}/>:<ChevronRight size={14} strokeWidth={2.5}/>}</i>
            </button>
            {on&&<p>{body}</p>}
          </article>;
        })}</div>
      </div>
    </section>

    <section className="bx-fillers" id="fillers">
      <h2>Add-On Procedure: Dermal Fillers</h2>
      <p>Dermal <a href={FILLERS} target="_blank" rel="noopener noreferrer">fillers</a> can be a great complement to Botox. While the neurotoxin relaxes muscles to smooth out dynamic wrinkles caused by facial expressions, dermal fillers help address static wrinkles and restore lost volume in the face. This additional treatment may target the nasolabial folds, marionette lines, and cheeks or lips. It provides an immediate plumping effect that can lift sagging areas caused by aging. When used together, dermal fillers and Botox provide complete facial rejuvenation.</p>
      <a className="bc-book" href={FILLERS} target="_blank" rel="noopener noreferrer">Learn More</a>
    </section>

    <section className="bx-split" id="recovery">
      <img src="/images/botox/recovery.webp" alt="Recovery after Botox"/>
      <div>
        <h2>Recovery After Botox</h2>
        <p>Botox injection sites can be swollen and bruised after treatment. These side effects typically resolve within a few days. However, in some cases, they may last up to a week. Patients are advised to avoid rubbing or touching the treated areas for at least 24 hours after Botox to prevent the neurotoxin from migrating into other facial muscles.</p>
        <p>Cold compresses can be applied to reduce swelling and bruising if needed. Patients may use over-the-counter pain medication, like acetaminophen or ibuprofen, to relieve minor discomfort. Strenuous exercise should be avoided for about 24 hours after injections.</p>
        <p>It takes approximately 3-7 days for the Botox effects to emerge and about two weeks for the full results to be visible. Touch-up injections can be provided to achieve additional improvements. The smoothing effects of a Botox treatment typically last 3-4 months, after which a maintenance session is required to preserve the results.</p>
      </div>
    </section>

    <section className="bx-after" id="after">
      <h2>Aftercare Tips</h2>
      <div>{tipCols.map((col,ci)=><ul key={ci}>{col.map(tip=>tip==='wait'
        ? <li key="wait">You should wait at least two weeks before undergoing other facial treatments, such as <a href={FACIALS} target="_blank" rel="noopener noreferrer">facials</a>, chemical peels, or microdermabrasion.</li>
        : <li key={tip}>{tip}</li>)}</ul>)}</div>
    </section>

    <section className="bx-fit" id="fit">
      <h2><span>Candidates</span> for Botox Treatment</h2>
      <div>{[fitLeft,fitRight].map((col,ci)=>{
        const open=ci===0?fitL:fitR;
        const set=ci===0?setFitL:setFitR;
        return <div key={ci}>{col.map(([title,body],i)=>{
          const on=open===i;
          return <article key={title} className={on?'on':''}>
            <button type="button" onClick={()=>set(on?-1:i)} aria-expanded={on}>
              <span>{title}</span>
              <i aria-hidden="true">{on?<ChevronUp size={14} strokeWidth={2.5}/>:<ChevronRight size={14} strokeWidth={2.5}/>}</i>
            </button>
            {on&&<p>{body}</p>}
          </article>;
        })}</div>;
      })}</div>
    </section>

    <section className="bx-benefits" id="benefits">
      <h2><span>Benefits</span> of Botox</h2>
      <div>{benefits.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="bx-cost" id="cost">
      <div>
        <h2>Cost of Botox in Chicago, IL</h2>
        <p>Botox cost in Chicago ranges from <strong>$10 to $15</strong> per unit. The number of units needed depends on the areas being treated and goals. The exact price for Botox is determined during the initial consultation. Each patient has unique facial anatomy and cosmetic goals. Our experienced aesthetician must evaluate the face, discuss the desired results, and create a treatment plan before offering price quotes. Laser Skin and Wellness Centers offers flexible financing via Cherry to make payments more convenient.</p>
        <a className="bc-book" href={FINANCE} target="_blank" rel="noopener noreferrer">Explore Financing Options</a>
      </div>
    </section>

    <section className="bx-different" id="different">
      <div>
        <h2>What Makes Our Botulinum Toxin Injections <span>Different From Others?</span></h2>
        <p>Laser Skin and Wellness Center is one of the best places in Chicago to get Botox injections. Our expert team provides cutting-edge, non-invasive treatments delivered by skilled nurse injectors and medical aestheticians. Whether patients want to smooth fine lines and wrinkles or enhance their beauty, they can trust us to deliver natural-looking outcomes.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
      </div>
      <img src="/images/botox/different.webp" alt="Dr. Shermi Parikh"/>
    </section>

    <section className="bx-gallery" id="gallery">
      <h2><span>Botox</span> Before &amp; After</h2>
      <div className="bx-gallery-row">
        <button type="button" className="bx-gallery-nav prev" aria-label="Previous photos" onClick={()=>setShot(i=>(i+shots.length-1)%shots.length)}><ChevronLeft size={18}/></button>
        {[0,1].map(offset=><img key={shots[(shot+offset)%shots.length]+offset} src={'/images/botox/'+shots[(shot+offset)%shots.length]} alt="Botox before and after"/>)}
        <button type="button" className="bx-gallery-nav next" aria-label="Next photos" onClick={()=>setShot(i=>(i+1)%shots.length)}><ChevronRight size={18}/></button>
      </div>
    </section>

    <section className="bc-dream">
      <div className="bc-dream-copy">
        <h2>Get Your Dream Results with non-surgical treatments</h2>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
    </section>

    <section className="bx-faq faqs">
      <h2>Frequently Asked Questions <span>(FAQs)</span></h2>
      <div className="faq-list">{faqs.map((item,i)=>{
        const on=faq===i;
        return <article className={on?'faq on':'faq'} key={item.q}>
          <button type="button" onClick={()=>setFaq(on?-1:i)} aria-expanded={on}>
            <span>{item.q}</span>
            <span className="faq-icon">{on?<ChevronUp size={16}/>:<ChevronRight size={16}/>}</span>
          </button>
          {on&&<p>{item.a}</p>}
        </article>;
      })}</div>
    </section>
  </SiteFrame>;
}
