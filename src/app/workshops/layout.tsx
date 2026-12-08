import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Essence of Vinyasa Flow Workshop – Thalwil, 28 Jan 2027",
  description:
    "Join Susi Davies on Thursday, 28 January 2027 (18:30–20:30) at BODYTALKS, Thalwil for The Essence of Vinyasa Flow in-person workshop. CHF 60, RSVP by 18 Jan 2027.",
  alternates: {
    canonical: "https://susidavies.com/workshops",
  },
  openGraph: {
    title: "The Essence of Vinyasa Flow Workshop | Susi Davies",
    description:
      "In-person yoga and breathwork workshop with Susi Davies on 28 January 2027 at BODYTALKS, Alte Landstrasse 32, Thalwil.",
    url: "https://susidavies.com/workshops",
    images: [{ url: "/images/vinyasa-flow-flyer.jpg", alt: "The Essence of Vinyasa Flow workshop flyer" }],
  },
};

export default function WorkshopsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
