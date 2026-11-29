import {notFound} from 'next/navigation';
import {BlogArticle} from '../BlogView';
import {getPost, posts} from '../posts';

type Params = {slug:string};

export function generateStaticParams(){
  return posts.map(post => ({slug:post.slug}));
}

export async function generateMetadata({params}:{params:Promise<Params>}){
  const {slug} = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {title:post.title + ' | Laser Skin & Wellness Center', description:post.description};
}

export default async function BlogPostPage({params}:{params:Promise<Params>}){
  const {slug} = await params;
  if (!getPost(slug)) notFound();
  return <BlogArticle slug={slug}/>;
}
