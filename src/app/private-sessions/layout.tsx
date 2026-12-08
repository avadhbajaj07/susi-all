import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Yoga & Movement Therapy Sessions in Thalwil & Online",
  description:
    "Book personalised 1-on-1 private yoga, movement therapy, breathwork, fascia release, and remedial sessions with Susi Davies in Thalwil, Zurich or online.",
  alternates: {
    canonical: "https://susidavies.com/private-sessions",
  },
  openGraph: {
    title: "Private 1-on-1 Sessions | Susi Davies",
    description:
      "Tailored movement therapy, yoga, breathwork, and remedial guidance in Thalwil, Switzerland or online worldwide.",
    url: "https://susidavies.com/private-sessions",
    images: [{ url: "/images/susi-davies4.jpg", alt: "Private 1-on-1 yoga session with Susi Davies" }],
  },
};

export default function PrivateSessionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
