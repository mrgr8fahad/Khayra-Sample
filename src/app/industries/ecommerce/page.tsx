import IndustryPage, { industryMetadata } from "../IndustryPage";

export const metadata = industryMetadata("ecommerce");

export default function Page() {
  return <IndustryPage slug="ecommerce" />;
}
