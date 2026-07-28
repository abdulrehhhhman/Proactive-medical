import type { Metadata } from "next";
import ReferralPartnersContent from "./ReferralPartnersContent";

export const metadata: Metadata = {
  title: "Referral Partners | Sober Living Houston",
  description:
    "Hospitals, treatment centers, and case managers — refer a client to our Houston sober living home quickly and easily.",
  openGraph: {
    title: "Referral Partners | Sober Living Houston",
    description:
      "Hospitals, treatment centers, and case managers — refer a client to our Houston sober living home quickly and easily.",
    url: "/referral-partners",
    type: "website",
  },
};

export default function ReferralPartnersPage() {
  return <ReferralPartnersContent />;
}
