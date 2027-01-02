import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("real-estate");

export default function Page() {
  return <IndustryPage slug="real-estate" />;
}
