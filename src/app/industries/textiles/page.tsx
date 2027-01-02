import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("textiles");

export default function Page() {
  return <IndustryPage slug="textiles" />;
}
