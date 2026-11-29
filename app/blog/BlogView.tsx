'use client';
import SiteFrame from '../components/SiteFrame';
import {getPost, posts, type Post} from './posts';

const BOOK = 'https://www.joinblvd.com/b/laser-skin-and-wellness/widget#/cart/menu?skipRedirect=true';

function Stamp(){
  return <a className="bl-stamp" href={BOOK} target="_blank" rel="noopener noreferrer" aria-label="Book your consultation">
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id="bl-ring" d="M38,96 A62,62 0 0,1 162,96"/></defs>
      <text fill="#fff" fontFamily="Karla, Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.4">
        <textPath href="#bl-ring">BOOK YOUR CONSULTATION</textPath>
      </text>
      <path d="M72 118 H128 M114 106 L128 118 L114 130" fill="none" stroke="#fff" strokeWidth="2"/>
    </svg>
  </a>;
}

export function BlogIndex(){
  return <SiteFrame>
    <section className="bl-hero">
      <div className="bl-hero-grid">
        <h1>Our Blog</h1>
        <Stamp/>
      </div>
    </section>
    <section className="bl-grid">
      {posts.map(post => <article className="bl-card" key={post.slug}>
        <a className="bl-photo" href={'/blog/' + post.slug} style={{backgroundImage:'url(' + post.image + ')'}} aria-label={post.title}/>
        <h2><a href={'/blog/' + post.slug}>{post.title}</a></h2>
        <a className="bl-more" href={'/blog/' + post.slug}>Learn More</a>
      </article>)}
    </section>
  </SiteFrame>;
}

export function BlogArticle({slug}:{slug:string}){
  const post:Post|undefined = getPost(slug);
  if (!post) return null;
  return <SiteFrame>
    <article className="bl-post">
      <a className="bl-back" href="/blog">All posts</a>
      <h1>{post.title}</h1>
      <img src={post.image} alt={post.alt}/>
      {post.sections.map(section => <section key={section.heading}>
        <h2>{section.heading}</h2>
        <p>{section.body}</p>
      </section>)}
      <a className="bc-book" href={BOOK} target="_blank" rel="noopener noreferrer">Book Your Consultation</a>
    </article>
  </SiteFrame>;
}
