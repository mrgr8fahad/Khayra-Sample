import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("home-interiors");

export default function Page() {
  return <IndustryPage slug="home-interiors" />;
}
