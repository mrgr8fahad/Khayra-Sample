import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("education");

export default function Page() {
  return <IndustryPage slug="education" />;
}
