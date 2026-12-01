import FeeCalculatorPage from '@/components/redesign/pending/FeeCalculatorPage';
import { JsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/redesign/seo';

export const metadata = pageMetadata({
  title: 'Passport Fee Calculator | Passport Suvidha',
  description: 'Instantly calculate applicable passport fees based on applicant details and service type.',
  path: '/feeCalculator',
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: 'Passport Fee Calculator' }])} />
      <FeeCalculatorPage />
    </>
  );
}
