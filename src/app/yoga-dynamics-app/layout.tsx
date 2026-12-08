import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dynamic Yoga App – Movement, Breathwork & Practice Library",
  description:
    "Practice yoga, functional alignment, guided pranayama, and restorative meditation anywhere with Susi Davies' Dynamic Yoga App and weekly live online sessions.",
  alternates: {
    canonical: "https://susidavies.com/yoga-dynamics-app",
  },
  openGraph: {
    title: "Dynamic Yoga App | Susi Davies",
    description:
      "On-demand movement library, guided breathwork, and weekly live online classes from Susi Davies.",
    url: "https://susidavies.com/yoga-dynamics-app",
    images: [{ url: "/images/susi-davies2.jpg", alt: "Dynamic Yoga App by Susi Davies" }],
  },
};

export default function YogaDynamicsAppLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
