import PolicyPage from '@/components/redesign/pending/PolicyPage';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/redesign/seo';
import { POLICIES } from '@/lib/redesign/data/pending/policies';

const doc = POLICIES['privacy-policy'];

export const metadata = pageMetadata({
  title: `${doc.title} | Passport Suvidha`,
  description: 'How Passport Suvidha collects, uses, shares and protects the personal information of its users.',
  path: doc.path,
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: doc.title }])} />
      <PolicyPage slug="privacy-policy" />
    </>
  );
}
