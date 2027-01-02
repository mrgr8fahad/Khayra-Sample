import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("professional-services");

export default function Page() {
  return <IndustryPage slug="professional-services" />;
}
