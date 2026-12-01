import type {Metadata} from 'next';
export const metadata: Metadata = {
  title: 'Microneedling with Exosomes & PDRN in Chicago, IL | Laser Skin & Wellness Center',
  description: 'Microneedling with exosomes and PDRN at Laser Skin & Wellness Center in Chicago. Collagen stimulation for smoother, healthier-looking skin. Call 312-972-6236.',
  robots: {index: false, follow: true}
};
export default function MicroneedlingLayout({children}:{children:React.ReactNode}){return children;}
