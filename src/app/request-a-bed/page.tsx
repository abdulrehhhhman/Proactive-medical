import type { Metadata } from "next";
import RequestABedForm from "./RequestABedForm";

export const metadata: Metadata = {
  title: "Request a Bed | Recovery Housing Houston",
  description:
    "Request a bed at our Houston sober living home. Our admissions team responds quickly with availability and next steps.",
  openGraph: {
    title: "Request a Bed | Recovery Housing Houston",
    description:
      "Request a bed at our Houston sober living home. Our admissions team responds quickly with availability and next steps.",
    url: "/request-a-bed",
    type: "website",
  },
};

export default function RequestABedPage() {
  return <RequestABedForm />;
}
