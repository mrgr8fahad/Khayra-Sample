import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("seo");

export default function Page() {
  return <ServicePage slug="seo" />;
}
