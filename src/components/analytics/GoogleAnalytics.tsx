import Script from "next/script";
import { IS_PREVIEW } from "@/lib/preview";

export default function GoogleAnalytics() {
  if (IS_PREVIEW) return null;

  const measurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-E1MK9E6XSR";
  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
