import {notFound} from 'next/navigation';
import data from '../../../cases.json';
import {GalleryCase} from '../../../GalleryView';

type Params = {group:string; category:string; slug:string};

export function generateStaticParams() {
  return data.cases.map(item => ({group: item.group, category: item.category, slug: item.slug}));
}

export async function generateMetadata({params}:{params:Promise<Params>}) {
  const {group, category, slug} = await params;
  const item = data.cases.find(entry => entry.group === group && entry.category === category && entry.slug === slug);
  if (!item) return {};
  return {
    title: item.title + ' | Laser Skin & Wellness Center',
    description: 'Before and after photos: ' + item.title + ' at Laser Skin & Wellness Center in Chicago, IL.'
  };
}

export default async function CasePage({params}:{params:Promise<Params>}) {
  const {group, category, slug} = await params;
  const item = data.cases.find(entry => entry.group === group && entry.category === category && entry.slug === slug);
  if (!item) notFound();
  return <GalleryCase group={group} category={category} slug={slug}/>;
}
