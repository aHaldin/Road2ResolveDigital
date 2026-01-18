import type { Metadata } from "next";
import GoogleProfileCarePage from "../../components/GoogleProfileCarePage";

export const metadata: Metadata = {
  title: "Google Business Profile Care | Road2Resolve Digital",
  description:
    "Calm, professional Google Business Profile care for local businesses that need accuracy, trust, and consistency."
};

export default function Page() {
  return <GoogleProfileCarePage />;
}
