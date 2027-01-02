import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("website-development");

export default function Page() {
  return <ServicePage slug="website-development" />;
}
