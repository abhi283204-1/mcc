import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import ScrollToHash from "@/components/ScrollToHash";
import MobileBottomNav from "@/components/MobileBottomNav";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

const GTM_ID = "GTM-W89PL4GW";
const SITE_URL = "https://www.mittalcarcare.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Car Service Center in Sahibabad, Ghaziabad | Mittal Car Care",
  description:
    "Multi-brand car service, repair, AC, denting-painting, insurance claims, PPF and ceramic coating at Raj Bagh, Sahibabad, Ghaziabad. Since 1993. Rated 4.9★ on Google.",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Mittal Car Care",
    locale: "en_IN",
    url: "./",
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_URL}/#business`,
  name: "Mittal Car Care",
  url: SITE_URL,
  telephone: "+91-96547-00404",
  foundingDate: "1993",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "S-5, Vrindavan Garden, Raj Bagh",
    addressLocality: "Sahibabad, Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201006",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:30",
      closes: "19:00",
    },
  ],
  areaServed: ["Sahibabad", "Ghaziabad", "Vaishali", "Indirapuram", "Shalimar Garden", "Dilshad Garden", "Shahdara", "East Delhi"],
  hasMap: "https://maps.google.com/?cid=4867404273702234050",
  sameAs: [
    "https://maps.google.com/?cid=4867404273702234050",
    "https://www.facebook.com/p/Mittal-Car-Scanning-100057513516646/",
    "https://www.instagram.com/mittal.carcare/",
    "https://www.youtube.com/@mittalcarcare",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className={`${poppins.className} pb-20 md:pb-0`}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <CartProvider>
          <ScrollToHash />
          {children}
          <MobileBottomNav />
        </CartProvider>
      </body>
    </html>
  );
}
