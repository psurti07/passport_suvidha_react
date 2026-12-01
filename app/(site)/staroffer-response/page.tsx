import PaymentResultPage from '@/components/redesign/pending/PaymentResultPage';
import { pageMetadata } from '@/lib/redesign/seo';

// Reads ?status= from the payment redirect on every request
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Star Offer Payment Status | Passport Suvidha',
  path: '/staroffer-response',
  noindex: true,
});

export default function Page() {
  return <PaymentResultPage variant="staroffer" />;
}
