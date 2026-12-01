"use client";

import Script from "next/script";
import { useState, useEffect } from "react";

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

export function TrackingPixels() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("dory-cookie-consent");
    if (consent === "accepted") {
      setConsented(true);
    }

    // Listen for consent changes (from CookieConsent component)
    function onStorage(e: StorageEvent) {
      if (e.key === "dory-cookie-consent" && e.newValue === "accepted") {
        setConsented(true);
      }
    }
    window.addEventListener("storage", onStorage);

    // Also listen for custom event (same-tab consent)
    function onConsent() {
      setConsented(true);
    }
    window.addEventListener("dory-consent-accepted", onConsent);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("dory-consent-accepted", onConsent);
    };
  }, []);

  if (!consented) return null;

  return (
    <>
      {/* Meta Pixel — only after consent */}
      {META_PIXEL_ID && (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      )}

      {/* Google Ads gtag — only after consent */}
      {GOOGLE_ADS_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GOOGLE_ADS_ID}');
            `}
          </Script>
        </>
      )}
    </>
  );
}
