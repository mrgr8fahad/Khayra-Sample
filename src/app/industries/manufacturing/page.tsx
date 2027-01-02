import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("manufacturing");

export default function Page() {
  return <IndustryPage slug="manufacturing" />;
}
