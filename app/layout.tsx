import type { Metadata } from 'next';
import { Great_Vibes, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import './accessibility.css';
import './hero-image-fix.css';
import './components/site-chrome.css';

const gaMeasurementId = 'G-1EMV5CKZVP';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-script',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://divaglamkreation.com'),
  title: {
    default: 'DivaglamKreation | Faith-Rooted Journals for Rest, Reflection & Renewal',
    template: '%s | DivaglamKreation',
  },
  description:
    'A quiet invitation to pause, reflect, and remember that you matter. Faith-rooted journals, gentle reminders, and meaningful pieces for the woman you are becoming.',
  applicationName: 'DivaglamKreation',
  keywords: ['faith journal', 'printable journal', 'gentle reset', 'self-care journal', 'DivaglamKreation'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'DivaglamKreation',
    title: 'DivaglamKreation | Faith-Rooted Journals for Rest, Reflection & Renewal',
    description:
      'A quiet invitation to pause, reflect, and remember that you matter. Faith-rooted journals, gentle reminders, and meaningful pieces for the woman you are becoming.',
    images: [
      {
        url: '/images/brand/glow-owl.png',
        alt: 'The DivaglamKreation Glow Owl — know HOO you are',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DivaglamKreation | Faith-Rooted Journals for Rest, Reflection & Renewal',
    description: 'A quiet invitation to pause, reflect, and remember that you matter.',
    images: ['/images/brand/glow-owl.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${greatVibes.variable}`}>
      <head>
        <Script
          id="openai-ads-pixel"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: "!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,\"script\",\"https://bzrcdn.openai.com/sdk/oaiq.min.js\");oaiq(\"init\",{pixelId:\"JeGAAkk4Cq1Lj7Tek3oHVn\",debug:true});",
          }}
        />
        <link rel="preconnect" href="https://www.facebook.com" />
      </head>
      <body>
        {children}
        <Script
          id="flodesk-universal"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "(function(w,d,t,h,s,n){w.FlodeskObject=n;var fn=function(){(w[n].q=w[n].q||[]).push(arguments);};w[n]=w[n]||fn;var f=d.getElementsByTagName(t)[0];var v='?v='+Math.floor(new Date().getTime()/(120*1000))*60;var sm=d.createElement(t);sm.async=true;sm.type='module';sm.src=h+s+'.mjs'+v;f.parentNode.insertBefore(sm,f);var sn=d.createElement(t);sn.async=true;sn.noModule=true;sn.src=h+s+'.js'+v;f.parentNode.insertBefore(sn,f);})(window,document,'script','https://assets.flodesk.com','/universal','fd');",
          }}
        />
        <Script
          id="metricool-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html:
              'function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"9c697d458cc362b89abd3af114f144d0"})});',
          }}
        />
        {process.env.VERCEL_ENV === 'production' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="dgk-google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
