import SiteMapPage from "@/components/redesign/pages/SiteMapPage";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/redesign/seo";

const crumbs = [{ label: "Site map" }];

export const metadata = pageMetadata({
  title: "Site Map | Passport Suvidha — All Pages & Services ",
  description:
    "Browse all pages on Passport Suvidha, including services, tools, FAQs, and legal info.",
  path: "/site-map",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <SiteMapPage />
    </>
  );
}
