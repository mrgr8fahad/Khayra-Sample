import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("branding");

export default function Page() {
  return <ServicePage slug="branding" />;
}
