import Script from 'next/script';

const WIDGET_ID='6b1523600c79e2b9d4071bb2';
const LOCATION_ID='wxuSyK7nf8ryWMVqZPGF';

export default function LeadConnectorChat(){
  return <>
    <div data-chat-widget data-widget-id={WIDGET_ID} data-location-id={LOCATION_ID}/>
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      strategy="afterInteractive"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id={WIDGET_ID}
    />
  </>;
}