import Script from "next/script";

// Google Analytics 4 (property betaalpauze.nl in het GA-account van Demmy). Laadt na het tonen van de pagina.
// Geen zichtbaar onderdeel, daarom geen story.
const GA_ID = "G-Z1YF4CJ8BL";

export function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
