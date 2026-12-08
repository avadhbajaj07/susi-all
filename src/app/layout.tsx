import type { Metadata } from "next";
import { Crimson_Pro, Cormorant_Garamond, Open_Sans } from "next/font/google";
import "./globals.css";
import "./contact.css";
import "./reference-pages.css";
import { site } from "@/lib/site";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://susidavies.com"),
  title: {
    default: "Susi Davies | Yoga, Movement Therapy, Breathwork & Mentoring in Thalwil",
    template: "%s | Susi Davies",
  },
  description:
    "Over 30 years of experience in yoga, movement therapy, remedial practice, breathwork, and life coaching in Thalwil, Zurich & online worldwide.",
  icons: {
    icon: "/images/susi-davies-favicon.png",
    apple: "/images/susi-davies-favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_CH",
    siteName: "Susi Davies",
    url: "https://susidavies.com",
    title: "Susi Davies | Yoga, Movement Therapy, Breathwork & Mentoring",
    description:
      "Over 30 years of experience helping individuals transform through yoga, movement therapy, breathwork, private sessions, workshops, and retreats.",
    images: [
      {
        url: "/images/susi-davies10.jpg",
        width: 2048,
        height: 838,
        alt: "Susi Davies Yoga Teacher and Movement Therapist in Thalwil, Switzerland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Susi Davies | Yoga, Movement Therapy, Breathwork & Mentoring",
    description:
      "30+ years of experience in yoga, movement therapy, breathwork, and coaching in Thalwil, Switzerland & online.",
    images: ["/images/susi-davies10.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HealthAndBeautyBusiness",
        "@id": "https://susidavies.com/#business",
        name: "Susi Davies Studio",
        url: "https://susidavies.com",
        image: "https://susidavies.com/images/susi-davies10.jpg",
        logo: "https://susidavies.com/images/susi-davies-logo-white-official.png",
        email: site.email,
        telephone: site.phone,
        description:
          "Yoga, functional movement therapy, remedial techniques, breathwork, teacher mentoring, and retreats led by Susi Davies in Thalwil, Zurich, Switzerland and online.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Gewerbestrasse 24",
          postalCode: "8800",
          addressLocality: "Thalwil",
          addressRegion: "ZH",
          addressCountry: "CH",
        },
        areaServed: [
          { "@type": "City", name: "Thalwil" },
          { "@type": "City", name: "Zurich" },
          { "@type": "Country", name: "Switzerland" },
          { "@type": "Place", name: "Worldwide Online" },
        ],
      },
      {
        "@type": "Person",
        "@id": "https://susidavies.com/#person",
        name: "Susi Davies",
        url: "https://susidavies.com",
        jobTitle: "Yoga Teacher, Movement Therapist, Breathwork Specialist & Life Coach",
        email: site.email,
        telephone: site.phone,
        worksFor: { "@id": "https://susidavies.com/#business" },
      },
      {
        "@type": "WebSite",
        "@id": "https://susidavies.com/#website",
        url: "https://susidavies.com",
        name: "Susi Davies",
        publisher: { "@id": "https://susidavies.com/#person" },
      },
    ],
  };

  return (
    <html lang="en" className={`${crimsonPro.variable} ${cormorantGaramond.variable} ${openSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
