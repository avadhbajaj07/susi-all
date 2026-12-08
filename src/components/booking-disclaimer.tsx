import Link from "next/link";

interface BookingDisclaimerProps {
  context?: "online" | "private" | "workshop" | "retreat" | "general";
}

const CONTEXT_NOTE: Record<NonNullable<BookingDisclaimerProps["context"]>, string> = {
  online:
    "Online classes and live video sessions take place remotely; please practise in a clear, safe space and listen to your body.",
  private:
    "Please share any injuries, medical conditions, or pregnancy prior to your private session so practice can be adapted safely.",
  workshop:
    "In-person workshop participation is voluntary and at your own risk. Please inform Susi of any physical limitations before class begins.",
  retreat:
    "Retreat participation (including yoga and outdoor climbing activities) is voluntary and at your own risk; adequate personal health, accident, and travel insurance is strongly recommended.",
  general:
    "Participation in all classes, sessions, workshops, and retreats is voluntary and at your own personal responsibility.",
};

export function BookingDisclaimer({ context = "general" }: BookingDisclaimerProps) {
  return (
    <div
      style={{
        marginBottom: 16,
        padding: "12px 14px",
        backgroundColor: "#F4F9FC",
        borderRadius: 10,
        border: "1px solid #BCD4E3",
        fontSize: 12.5,
        lineHeight: 1.55,
        color: "#2B3D44",
      }}
    >
      <strong style={{ color: "var(--blue)" }}>Participation &amp; Health Notice:</strong>{" "}
      {CONTEXT_NOTE[context]} Yoga, movement, and breathwork are not a substitute for professional medical advice.{" "}
      <Link
        href="/yoga-disclaimer"
        style={{ color: "var(--blue)", textDecoration: "underline", fontWeight: 600 }}
      >
        Read full Yoga Disclaimer
      </Link>
      .
    </div>
  );
}
