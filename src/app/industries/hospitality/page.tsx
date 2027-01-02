import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("hospitality");

export default function Page() {
  return <IndustryPage slug="hospitality" />;
}
