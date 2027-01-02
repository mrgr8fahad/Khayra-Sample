import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("healthcare");

export default function Page() {
  return <IndustryPage slug="healthcare" />;
}
