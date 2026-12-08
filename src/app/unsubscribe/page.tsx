import type { Metadata } from "next";
import { UnsubscribeClient } from "./unsubscribe-client";

export const metadata: Metadata = {
  title: "Unsubscribe from Newsletter",
  description: "Manage or cancel your email newsletter subscription with Susi Davies.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://susidavies.com/unsubscribe",
  },
};

export default function UnsubscribePage() {
  return <UnsubscribeClient />;
}
