import type { Metadata } from "next";
import MainLandingPage from "../components/MainLandingPage";
import { MAIN_PAGE } from "../lib/constants";

export const metadata: Metadata = {
  title: MAIN_PAGE.metaTitle,
  description: MAIN_PAGE.metaDescription,
  openGraph: {
    title: MAIN_PAGE.metaTitle,
    description: MAIN_PAGE.metaDescription,
    type: "website",
    locale: "en_GB"
  }
};

export default function Page() {
  return <MainLandingPage />;
}
