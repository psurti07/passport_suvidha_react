import PaymentResultPage from '@/components/redesign/pending/PaymentResultPage';
import { pageMetadata } from '@/lib/redesign/seo';

// Reads ?status= from the payment redirect on every request
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Bumper Offer Payment Status | Passport Suvidha',
  path: '/bumperoffer-response',
  noindex: true,
});

export default function Page() {
  return <PaymentResultPage variant="bumperoffer" />;
}
