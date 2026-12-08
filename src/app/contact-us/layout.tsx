import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Susi Davies – Thalwil Studio & Online Enquiries",
  description:
    "Get in touch with Susi Davies in Thalwil, Zurich (hello@susidavies.com · +41 79 854 97 52) regarding private sessions, workshops, mentoring, and retreats.",
  alternates: {
    canonical: "https://susidavies.com/contact-us",
  },
  openGraph: {
    title: "Contact Susi Davies | Thalwil, Switzerland",
    description:
      "Reach Susi Davies for yoga, movement therapy, private sessions, coaching, and Greece retreat availability.",
    url: "https://susidavies.com/contact-us",
    images: [{ url: "/images/susi-davies12.jpg", alt: "Contact Susi Davies" }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
