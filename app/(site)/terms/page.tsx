import PolicyPage from '@/components/redesign/pending/PolicyPage';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/redesign/seo';
import { POLICIES } from '@/lib/redesign/data/pending/policies';

const doc = POLICIES['terms'];

export const metadata = pageMetadata({
  title: `${doc.title} | Passport Suvidha`,
  description: 'The terms and conditions that govern the use of Passport Suvidha’s passport facilitation and consultancy services.',
  path: doc.path,
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: doc.title }])} />
      <PolicyPage slug="terms" />
    </>
  );
}
