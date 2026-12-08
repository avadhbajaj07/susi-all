import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Session or Online Yoga Class in Thalwil & Online",
  description:
    "Reserve a 1-on-1 private yoga session, life coaching, teacher mentoring, or weekly Dynamic Movement online class pass with Susi Davies in Thalwil or online.",
  alternates: {
    canonical: "https://susidavies.com/book",
  },
  openGraph: {
    title: "Book a Session with Susi Davies",
    description:
      "Schedule private sessions at Gewerbestrasse 24, 8800 Thalwil or live online classes via Teams.",
    url: "https://susidavies.com/book",
    images: [{ url: "/images/susi-davies13.jpg", alt: "Book a yoga session with Susi Davies" }],
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
