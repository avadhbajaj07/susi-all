import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Susi Davies Journal – Yoga, Movement & Breathwork Notes",
  description:
    "Read Susi Davies' practice notes, reflections on yoga philosophy, breathwork, and retreat updates, and subscribe to her monthly newsletter.",
  alternates: {
    canonical: "https://susidavies.com/blog",
  },
  openGraph: {
    title: "The Susi Davies Journal & Newsletter | Susi Davies",
    description:
      "Reflections on mindful movement, breathwork, yoga mentoring, and retreat announcements from Thalwil, Switzerland.",
    url: "https://susidavies.com/blog",
    images: [{ url: "/images/susi-davies15.jpg", alt: "The Susi Davies Journal" }],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
