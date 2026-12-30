import { JsonLd } from "../../components/general/JsonLd";
import { breadcrumbJsonLd, contactPageMetadata } from "../../data/metaData";

export const metadata = contactPageMetadata;

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      {children}
    </>
  );
}
