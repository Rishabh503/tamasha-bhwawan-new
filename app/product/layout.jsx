import { JsonLd } from "../../components/general/JsonLd";
import { breadcrumbJsonLd, productJsonLd, productPageMetadata } from "../../data/metaData";

export const metadata = productPageMetadata;

export default function ProductLayout({ children }) {
  return (
    <>
      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Riyaz Planner", path: "/product" }])} />
      {children}
    </>
  );
}
