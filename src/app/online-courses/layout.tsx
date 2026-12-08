import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Yoga Classes & 1-on-1 Mentoring",
  description:
    "Join QualiCert-certified live online Dynamic Movement yoga classes (Mon 18:30, Tue 11:45, Wed 09:00 CET, CHF 25) or book 1-on-1 online mentoring with Susi Davies.",
  alternates: {
    canonical: "https://susidavies.com/online-courses",
  },
  openGraph: {
    title: "Online Courses & Live Classes | Susi Davies",
    description:
      "Weekly live Dynamic Movement classes via Teams, private online mentoring, and teacher further development with E-RYT 500 instructor Susi Davies.",
    url: "https://susidavies.com/online-courses",
    images: [{ url: "/images/susi-davies16.jpg", alt: "Live online yoga and movement classes with Susi Davies" }],
  },
};

export default function OnlineCoursesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
