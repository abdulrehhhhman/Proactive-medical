import type { Metadata } from "next";
import JoinWaitlistForm from "./JoinWaitlistForm";

export const metadata: Metadata = {
  title: "Join the Waitlist | Sober Living Houston",
  description:
    "No beds available right now? Join our waitlist and be the first to know when a spot opens at our Houston recovery home.",
  openGraph: {
    title: "Join the Waitlist | Sober Living Houston",
    description:
      "No beds available right now? Join our waitlist and be the first to know when a spot opens at our Houston recovery home.",
    url: "/join-waitlist",
    type: "website",
  },
};

export default function JoinWaitlistPage() {
  return <JoinWaitlistForm />;
}
