import PolicyPage from '@/components/redesign/pending/PolicyPage';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/redesign/seo';
import { POLICIES } from '@/lib/redesign/data/pending/policies';

const doc = POLICIES['refund-policy'];

export const metadata = pageMetadata({
  title: `${doc.title} | Passport Suvidha`,
  description: 'The terms under which Passport Suvidha processes refunds for passport application services and related fees.',
  path: doc.path,
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: doc.title }])} />
      <PolicyPage slug="refund-policy" />
    </>
  );
}
