import type {Metadata} from 'next';

export const metadata:Metadata = {
  title:'Our Blog | Laser Skin & Wellness Center',
  description:'Skincare and wellness notes from Laser Skin & Wellness Center in Chicago, covering laser treatments, injectables, and body contouring.'
};

export default function BlogLayout({children}:{children:React.ReactNode}){
  return children;
}
