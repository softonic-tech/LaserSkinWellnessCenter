import type {Metadata} from 'next';
export const metadata: Metadata = {
  title: 'Pico Laser Treatment in Chicago, IL | Laser Skin & Wellness Center',
  description: 'Pico Laser at Laser Skin & Wellness Center in Chicago for tattoo removal and hyperpigmentation. Ultra-short pulses shatter pigment with virtually zero downtime. Call 312-972-6236.',
  robots: {index: false, follow: false}
};
export default function PicoLaserLayout({children}:{children:React.ReactNode}){return children;}
