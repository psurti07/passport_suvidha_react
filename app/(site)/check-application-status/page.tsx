import CheckStatusPage from '@/components/redesign/pending/CheckStatusPage';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/redesign/seo';

export const metadata = pageMetadata({
  title: 'Check Application Status | Passport Suvidha',
  description: 'Track the status of your passport application with your mobile number, last name and date of birth.',
  path: '/check-application-status',
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: 'Check Application Status' }])} />
      <CheckStatusPage />
    </>
  );
}
