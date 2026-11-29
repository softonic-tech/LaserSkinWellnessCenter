import {notFound} from 'next/navigation';
import data from '../../cases.json';
import {GalleryCategory} from '../../GalleryView';

type Params = {group:string; category:string};

export function generateStaticParams() {
  return data.categories.map(item => ({group: item.group, category: item.slug}));
}

export async function generateMetadata({params}:{params:Promise<Params>}) {
  const {group, category} = await params;
  const cat = data.categories.find(item => item.group === group && item.slug === category);
  if (!cat) return {};
  return {
    title: cat.name + ' Before and After | Laser Skin & Wellness Center',
    description: 'Before and after photos of ' + cat.name + ' at Laser Skin & Wellness Center in Chicago, IL.'
  };
}

export default async function CategoryPage({params}:{params:Promise<Params>}) {
  const {group, category} = await params;
  const cat = data.categories.find(item => item.group === group && item.slug === category);
  if (!cat) notFound();
  return <GalleryCategory group={group} category={category}/>;
}
