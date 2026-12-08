import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yoga & Climbing Retreat – Leonidio, Greece (June 3–10, 2028)",
  description:
    "Join Susi Davies for the Yoga & Climbing Retreat in Leonidio, Greece (June 3–10, 2028). For all levels, daily yoga, 3 afternoons outdoor climbing, price TBA.",
  alternates: {
    canonical: "https://susidavies.com/retreats",
  },
  openGraph: {
    title: "Yoga & Climbing Retreat – Greece, June 2028 | Susi Davies",
    description:
      "A retreat combining yoga with the adventure of rock climbing. June 3–10, 2028, Leonidio, Peloponnese, Greece. All levels welcome. Daily yoga sessions, 3 afternoons outdoor climbing, all gear provided.",
    url: "https://susidavies.com/retreats",
    images: [{ url: "/images/retreat/susidavies_retreat3.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga & Climbing Retreat – Greece 2028 | Susi Davies",
    description:
      "Join Susi Davies for a Yoga & Climbing Retreat in Leonidio, Greece. June 3–10, 2028. All levels. All climbing gear provided.",
  },
};

export default function RetreatsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
