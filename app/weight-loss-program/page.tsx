'use client';
import {useEffect,useState} from 'react';
import {ChevronRight,ChevronUp} from 'lucide-react';
import SiteFrame from '../components/SiteFrame';

const BOOK='https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';

const steps=[
  {n:'01',title:'Consultation and Lab Work',body:'We begin with a medical evaluation and full lab panel to understand your health baseline and determine the safest, most effective plan.'},
  {n:'02',title:'Review, Meal Plan, and Weekly Injections',body:'Your provider reviews your results, outlines a realistic meal plan, and teaches you how to administer your weekly injections at home or in office.'},
  {n:'03',title:'Ninety Day Reset',body:'Your 90-day reset includes your weight loss treatment plus two liquid lipo sessions to help target stubborn fat and enhance your overall results.'}
];
const fit=[
  'Have struggled to lose weight with traditional methods',
  'Have a BMI of 27+ with weight-related concerns',
  'Experience persistent cravings or overeating',
  'Want a medically supervised approach',
  'Are ready to commit to lifestyle changes'
];
const notice=[
  'Appetite regulation that makes healthy choices easier',
  'Support for individuals managing obesity and related conditions',
  'Positive impact on cardiovascular wellness',
  'Increased daily energy and vitality',
  'Sustainable weight management with long-term results'
];
const includes=[
  'Personalized treatment planning',
  'Nutrition and lifestyle guidance',
  'Ongoing medical oversight',
  'Supportive treatments like liquid lipo'
];
const reasons=[
  ['Lab-based','evaluation before','starting'],
  ['Physician-guided','dosing and','adjustments'],
  ['Integrated liquid','lipo sessions for','enhanced results'],
  ['Ongoing support so','you are never','navigating this','alone']
];
const reviews=[
  {name:'Ray S.',lead:'Hi. I am 40 yo male and I work in a restaurant as a server, I go to the gym 3-4 times per week and I take dance lessons every week. So I move around a lot in my daily life. However no matter what I did my stomach wasn\'t giving up and didn\'t want to go down and',more:'was feeling very self-conscious about it. When I started working at my current employment there was a lady manager who\'s names was Lucy, who was pregnant at the time, and everyone would call the me the Second Lucy because of my big stomach. So one day I showed up at Laser Skin & Wellness Center and after a careful consultation with Dr. Perikh I decided to undergo the body contouring for my big stomach. Right after the first session there were visible results and my work jeans got loose on me. I really liked Magic Muscle (EmSculpt) on my stomach that helped engage the deeper abdominal muscles which is very very hard to get to during regular workouts. I felt like I was doing 5000 crunches in 30 mins. YES, you heard right 5000. As a result my upper abs started to show. The other part of the treatment I really liked is the Sauna Blanket. After every use I felt like I just came from a hard workout at the gym. Just to put in prospective, usually an hour of workout I burn about 700-800 calories at the gym (I do both: lifting and cardio everyday) and with this blanket I burnt 600 in just half an hour! So if you are looking for something noninvasive with no down time and rapid results to get rid of fat I highly recommend you to give it try. You won\'t regret it. Since wear an apron at work it was rubbing against my stomach and caused ingrown hair because I shave all over. Needless to say when Dr. Perikh saw it the first time asked me what happened. So she she introduced me to their laser hair removal treatment. And I decided to have it done all over my body. And let me tell you something, this laser is nothing I have seen before (I had laser hair removal done on my chest and stomach about 20 years ago unsuccessfully and it was VERY painful). It doesn\'t hurt at all. And after the first season the skin felt very velvety to the touch and silky smooth! I was just standing in the mirror admiring how it looks. And usually I never do that. I also have became one of those who are watching themselves in the mirror at the gym and I thought to myself I have just a nice skin tone (when I was wearing shorts). I would always get bumps and ingrown hair specially in the bikini line and where the belt goes on my stomach. Before I would have to shave my body every week. Not I only have to shave it every 2nd week and this is just after the second session of laser hair removal. I would say that I see at least 30 percent in hair reduction and the hair does grow back it\'s very fine, thin and light in color So I am happy to report that the apron rubs against my chest now and not against my stomach which mean no more bumps and ingrown hair on my stomach or on the bikini line or anywhere else. I do get a lot of compliments on "how strong "I look. My stomach is flat now, my chest is more out than my stomach and I lost 2 pants sizes. And also, I tie the belt two notches down. With this weight loss program you do learn how to eat healthy to loose fat and I am not saying I never cheat but even then I get great results. It helped me gained not just my waist back but also my self confidence.I am not afraid to put my stomach out there anymore. So don\'t wait any longer! Come in and try it out! If I can do it everyone can!'},
  {name:'Amanda P.',lead:'I had a great experience with Laser Skin & Wellness Center. I completed a 6 week weight loss program paired with 6 body contouring treatments and the results were amazing. I lost about 25 pounds in 6 weeks, inches off of my waist, and I went from a size 10 to a size 6/8 in jeans.The diet was strict but was not a calorie counting diet so it was pretty easy to adjust to eating the foods and portions recommended',more:'in the diet plan.I\'ve had 2 pregnancies in the last 3 years and after completing this program my abdomen/stomach area is so much flatter and tighter I am finally back to my pre-baby weight.Dr. Parikh, Carolyn, & Nancy were all amazing, always super helpful and professional. All around it was a 10/10 experience.'},
  {name:'Nancy B.',lead:'I finally found a weight/wellness program that worked for me!! As a 50+ year old, mom of two, I have tried just about every "program" out there. And while most worked for me in losing the weight, the Laser Skin & Wellness center\'s combined Weight Loss Accelerator (WLA) program and body contouring/sculpting combo has resulted in lasting results for me. I am finally comfortable having my picture taken and I\'m wearing',more:'clothes I haven\'t been able to wear in more than seven years! This summer, I was even comfortable wearing a bathing suit in public!! In two months, I lost 30 pounds and 20 inches. I\'ve completed both the WLA and body contouring components and a) have kept the weight off (actually, I\'m still losing, but more slowly) and b) feel great!!! For me, it has been a life changing experience. I have more energy overall. The best part, I physically and mentally feel great and continue to follow the nutritional guidelines of a low fat, low carb, low sugar, and low dairy diet. In addition, I\'ve added in regular exercise. The best part, I don\'t get "hangry" anymore, it\'s rare my stomach growls, and I don\'t have the afternoon "blahs". I also have enough energy to regularly exercise and actually enjoy it!! I would highly recommend the WLA and body contouring available through the Laser Skin & Wellness Center!! The body contouring component of the program was unique/customized to the goals I wanted to achieve and was well worth it!! Fantastic weight/wellness/body image results were achieved through these combined programs in just 8 weeks!!'},
  {name:'Debra L.',lead:'I just finished the weight loss accelerator program. I lost 20 pounds in less than 3 months and I am thrilled. After menopause, I started to put on weight. I tried every diet out there and nothing worked for me. When I heard I could lose 20 or more pounds with this program I figured it was worth a try. I found the program to be so easy. I eat all my own food – nothing boxed or prepackaged. I’m never hungry and I really',more:'enjoy my meals. This program has motivated me to do all the right things. I’m drinking more water. I’m not snacking in front of the tv like I used to and I’m making good meal choices. Another aspect of this program that I like is the support I receive from the team and the tools available. There are tools to track food, weight loss, exercise, water intake, etc. There is a cookbook, a site where all of us in the program can communicate and support each other and most importantly, a team who are always available to answer questions or get us on track. I tell everyone I know about this program. I highly recommend it.'}
];
const faqs=[
  {q:'Am I a candidate for the medically supervised program?',a:'You may be a good fit if you’ve struggled to lose weight through diet and exercise alone, have a BMI of 27+ with weight-related concerns, experience persistent cravings or overeating, and are ready to commit to a medically supervised, lifestyle-focused approach. A consultation and lab review are required to confirm eligibility.'},
  {q:'How much weight can I expect to lose?',a:'Results vary by individual, but many patients see meaningful weight loss develop over 12 to 16 weeks, with appetite reduction often noticeable within the first few weeks.'},
  {q:'Are weekly injections required?',a:'Yes — the program includes weekly injections, which patients learn to administer at home or receive in-office as part of their physician-guided plan.'},
  {q:'Is the program covered by insurance?',a:'Medically supervised weight loss programs, including injectable medications, are typically not covered by insurance, though HSA/FSA funds may be used and some plans offer partial coverage for patients with a qualifying diagnosis — our team can help you check your specific benefits.'},
  {q:'What\'s included in the 90-day reset?',a:'The 90-day reset includes your personalized weight loss treatment plan plus two Liquid Lipo sessions to help target stubborn fat and enhance overall results.'}
];

export default function WeightLossProgram(){
  const [faq,setFaq]=useState(0);
  const [review,setReview]=useState(0);
  const [openReview,setOpenReview]=useState<number|null>(null);
  const [paused,setPaused]=useState(false);
  const [play,setPlay]=useState(false);
  useEffect(()=>{
    if(paused||openReview!==null) return;
    const id=window.setInterval(()=>setReview(current=>(current+1)%reviews.length),5000);
    return ()=>window.clearInterval(id);
  },[paused,openReview]);
  const turn=(dir:number)=>{setReview(current=>(current+dir+reviews.length)%reviews.length);setOpenReview(null);};
  const shown=[review,(review+1)%reviews.length];
  return <SiteFrame>
    <section className="wlp-hero">
      <div className="wlp-hero-copy">
        <h1>Weight Loss Program<br/><span>In Chicago, IL</span></h1>
        <p>Our physician-guided Weight Loss Program is designed to help reduce appetite, improve metabolic balance, and support steady, sustainable weight loss. Every plan begins with lab work and medical evaluation, so your treatment is personalized, safe, and never guesswork.</p>
        <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
      </div>
    </section>

    <section className="wlp-different">
      <div className="wlp-different-row">
        <div className="wlp-different-copy">
          <h2>What Makes Our<br/><span>Program Different</span></h2>
          <h3>Medical oversight from start to finish</h3>
          <p>This is not a generic weight loss plan or a simple weekly injection. Your program is designed and monitored by a physician who reviews your labs, adjusts your dosing, and guides your progress. You receive structured support, clear instruction, and a 90-day reset that includes additional <a href="/body-contouring">fat-reduction treatments</a> for enhanced results.</p>
          <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
        </div>
        <div className="wlp-film">
          {play?<iframe src="https://player.vimeo.com/video/1164596620?autoplay=1&title=0&byline=0&portrait=0" title="What makes our weight loss program different" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/>:<button type="button" onClick={()=>setPlay(true)} aria-label="Play video"><img src="/images/weight/poster.png" alt=""/></button>}
        </div>
      </div>
    </section>

    <section className="wlp-gallery">
      <div>
        <h2>Before &amp; After</h2>
        <a className="bc-book" href="/#results">View Our Gallery</a>
      </div>
      <img src="/images/weight/gallery.webp" alt="Weight loss before and after"/>
    </section>

    <section className="wlp-works">
      <h2>How Our Program Works</h2>
      <div className="wlp-steps">
        {steps.map(step=><article key={step.n}>
          <span>{step.n}</span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </article>)}
      </div>
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </section>

    <section className="wlp-split">
      <div>
        <h2>Am I a Candidate?</h2>
        <h3>For those who need more than diet and exercise</h3>
        <p>You may be a good fit if you:</p>
        <ul>{fit.map(line=><li key={line}>{line}</li>)}</ul>
        <p>A consultation and lab review are required to confirm eligibility.</p>
      </div>
      <img src="/images/weight/program.webp" alt="Medically supervised weight loss"/>
    </section>

    <section className="wlp-notice">
      <div className="wlp-notice-inner">
        <div className="wlp-notice-copy">
          <h2>What You’ll Notice<br/>With Our Program</h2>
          <p>Our weight loss program is designed to deliver changes you can see and improvements you can live every day.</p>
          <p><em>Most patients notice appetite reduction within the first few weeks, with meaningful weight loss developing over 12 to 16 weeks.</em></p>
        </div>
        <div className="wlp-notice-list">
          {notice.map((line,i)=><article key={line}>
            <svg className="wlp-check" width="78" height="76" viewBox="0 0 78 76" fill="none" aria-hidden="true"><path d="M39 3.5C58.6924 3.5 74.5 19.0313 74.5 38C74.5 56.9687 58.6924 72.5 39 72.5C19.3076 72.5 3.5 56.9687 3.5 38C3.5 19.0313 19.3076 3.5 39 3.5Z" fill={`url(#wlp-check-${i})`} stroke="white" strokeWidth="7"/><path d="M53 27.5L33.75 46.75L25 38" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id={`wlp-check-${i}`} x1="0" y1="38" x2="78" y2="38" gradientUnits="userSpaceOnUse"><stop stopColor="#8248D6"/><stop offset="0.478256" stopColor="#6E30C2"/><stop offset="1" stopColor="#4F10A9"/></linearGradient></defs></svg>
            <p>{line}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="wlp-reviews" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
      <div className="wlp-reviews-inner">
        <div className="wlp-reviews-copy">
          <h2>Our<br/><span>testimonials</span></h2>
          <div className="wlp-reviews-controls">
            <a className="wlp-reviews-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book A Consultation</a>
            <div className="wlp-review-nav">
              <button type="button" aria-label="Previous review" onClick={()=>turn(-1)}><svg width="14" height="25" viewBox="0 0 14 25" fill="none" aria-hidden="true"><path d="M12.75 23.5085L1.6208 12.3792L12.75 1.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
              <button type="button" aria-label="Next review" onClick={()=>turn(1)}><svg width="14" height="25" viewBox="0 0 14 25" fill="none" aria-hidden="true"><path d="M1.25 23.5085L12.3792 12.3792L1.25 1.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
            </div>
          </div>
        </div>
        <div className="wlp-reviews-stage">
          <div className="wlp-reviews-track">
            {shown.map((index,slot)=>{
              const item=reviews[index];
              const open=openReview===index;
              return <article key={item.name} className={slot===1?'wlp-reviews-card wlp-reviews-extra':'wlp-reviews-card'}>
                <div className="wlp-reviews-top">
                  <img src="/images/weight/quote.webp" alt=""/>
                  <p className="wlp-reviews-name">-{item.name.toUpperCase()}</p>
                </div>
                <p className="wlp-reviews-body">{open?`${item.lead} ${item.more}`:item.lead} <button type="button" className="wlp-read" onClick={()=>setOpenReview(open?null:index)}>{open?'Read less':'Read more'}</button></p>
              </article>;
            })}
          </div>
          <a className="wlp-more" href="/testimonials">More Reviews</a>
        </div>
      </div>
    </section>

    <section className="wlp-doctor">
      <div className="wlp-doctor-inner">
        <div className="wlp-doctor-copy">
          <h2>Meet<br/><span>Dr. Shermi Parikh</span></h2>
          <p>Dr. Shermi Parikh brings over two decades of medical practice and more than ten years in aesthetic medicine. She has built a reputation for combining clinical expertise with patient-focused care, ensuring safe and natural results across every treatment.</p>
          <p>With her guidance, our Weight Loss Program is supported by proven knowledge and a commitment to helping patients achieve lasting change.</p>
          <a className="wlp-doctor-book" href="/meet-our-team">About Dr. Shermi</a>
        </div>
        <img src="/images/weight/doctor.webp" alt="Dr. Shermi Parikh"/>
      </div>
    </section>

    <section className="wlp-approach">
      <div className="wlp-approach-inner">
        <img src="/images/weight/services.webp" alt="Weight loss services in Chicago"/>
        <div className="wlp-approach-copy">
          <h2>Our Approach<br/><span>to Weight Loss</span></h2>
          <h3>Safe, sustainable, medically supervised</h3>
          <p className="wlp-approach-lead">Your program includes:</p>
          <ul>{includes.map(line=><li key={line}>{line}</li>)}</ul>
          <p className="wlp-approach-goal">Our goal is to help you lose weight effectively while protecting your overall health and well-being.</p>
        </div>
      </div>
    </section>

    <section className="wlp-why">
      <div className="wlp-why-inner">
        <h2>Why Patients Choose Us</h2>
        <p>For those who need more than diet and exercise</p>
        <div className="wlp-why-grid">
          {reasons.map(lines=><article key={lines[0]}>{lines.map(line=><span key={line}>{line}</span>)}</article>)}
        </div>
      </div>
    </section>

    <section className="bc-dream wlp-dream">
      <div className="bc-dream-copy">
        <h2>Don’t wait for change, create it</h2>
        <p>Start your journey today with a simple consultation</p>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation"><img src="/images/Group-64.png" alt=""/></a>
      </div>
      <img className="bc-dream-photo" src="/images/sculpt/get-your-dream-results-with-non-invasive-treatments.webp" alt=""/>
    </section>

    <section className="wlp-faq faqs">
      <h2>Weight Loss Program, <span>the FAQs</span></h2>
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
  </SiteFrame>;
}
