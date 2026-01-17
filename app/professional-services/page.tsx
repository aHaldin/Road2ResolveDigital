import type { Metadata } from "next";
import { SECTOR_PAGES } from "../../lib/constants";
import SectorPage from "../../components/SectorPage";

const sector = SECTOR_PAGES["professional-services"];

export const metadata: Metadata = {
  title: sector.metaTitle,
  description: sector.metaDescription,
  openGraph: {
    title: sector.metaTitle,
    description: sector.metaDescription,
    type: "website",
    locale: "en_GB"
  }
};

export default function Page() {
  return <SectorPage sector={sector} activeLink="Professional services" />;
}
