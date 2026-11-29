import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Before And After Photo Gallery | Laser Skin & Wellness Center',
  description: 'Discover transformations at Laser Skin and Wellness Center in Chicago, IL. See real results from non-surgical body and face treatments.'
};

export default function GalleryLayout({children}:{children:React.ReactNode}) {
  return children;
}
