import ServicePage, { serviceMetadata } from "../ServicePage";

export const metadata = serviceMetadata("sem");

export default function Page() {
  return <ServicePage slug="sem" />;
}
