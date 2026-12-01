'use client';

import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Mail, Phone, XCircle } from 'lucide-react-redesign';
import { Button } from '@/components/redesign/common/Button';
import { EmailText } from '@/components/redesign/common/EmailText';
import { site } from '@/lib/redesign/data/site';
import { cn } from '@/lib/redesign/utils/cn';

export type PaymentResultVariant = 'payment' | 'cardoffer' | 'staroffer' | 'bumperoffer';

interface ResultCopy {
  successText: string[];
  failureText: string;
  /** Second button on the failure screen, when the original page had one. */
  failureAction?: { label: string; to: string };
}

/* Wording and links are the original response pages', unchanged. */
const PAYMENT_SUCCESS = [
  'Dear Customer, your payment has been received successfully. For your further passport process, our team will contact you shortly with the next step.',
  'प्रिय ग्राहक, आपका पेमेंट सफलतापूर्वक प्राप्त हो गया है। पासपोर्ट की आगे की प्रक्रिया के लिए, हमारी टीम जल्द ही आपसे संपर्क करके अगले कदम के बारे में बताएगी।',
];
const PAYMENT_FAILURE =
  "We couldn't complete your payment. Please try again. If the amount was deducted, it will be refunded automatically as per your bank's processing timeline.";

const COPY: Record<PaymentResultVariant, ResultCopy> = {
  // app/(legacy)/payment-response
  payment: { successText: PAYMENT_SUCCESS, failureText: PAYMENT_FAILURE, failureAction: { label: 'Try Another Method', to: '/staroffer' } },
  // app/(legacy)/cardoffer-response and staroffer-response (their retry link was commented out)
  cardoffer: { successText: PAYMENT_SUCCESS, failureText: PAYMENT_FAILURE },
  staroffer: { successText: PAYMENT_SUCCESS, failureText: PAYMENT_FAILURE },
  // app/(legacy)/bumperoffer-response — 'Try Again' originally linked to /bumper-offer (a 404);
  // corrected to the existing offer page /bumperoffer (approved by the client).
  bumperoffer: {
    successText: [
      'Dear Customer, your Bumper Offer payment has been received successfully. Our team will contact you shortly regarding the next steps.',
      'प्रिय ग्राहक, आपका बंपर ऑफर पेमेंट सफलतापूर्वक प्राप्त हो गया है। आगे की प्रक्रिया के लिए हमारी टीम जल्द ही आपसे संपर्क करेगी।',
    ],
    failureText:
      "We couldn't complete your Bumper Offer payment. Please try again. If the amount was deducted, it will be refunded automatically according to your bank's processing timeline.",
    failureAction: { label: 'Try Again', to: '/bumperoffer' },
  },
};

/**
 * Payment response screen. As in the original pages, the outcome shown depends only on the
 * `status` URL parameter set by the payment flow: `status=success` shows the success message,
 * any other value (or none) shows the unsuccessful message. Nothing is verified or stored here.
 */
export default function PaymentResultPage({ variant }: { variant: PaymentResultVariant }) {
  const searchParams = useSearchParams();
  const status = searchParams.get('status');
  const isSuccess = status === 'success';
  const copy = COPY[variant];

  return (
    <section className="relative isolate overflow-hidden bg-navy-50">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-navy-900/[0.06] to-transparent" />
      <div className="container-wide flex justify-center py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line-200 bg-white shadow-lg">
          <span aria-hidden className={cn('block h-1.5 w-full', isSuccess ? 'bg-gradient-to-r from-navy-700 to-gold-400' : 'bg-danger')} />
          <div className="px-6 py-10 text-center sm:px-12 sm:py-12">
            <span
              className={cn(
                'mx-auto flex h-20 w-20 items-center justify-center rounded-full ring-8',
                isSuccess ? 'bg-success/10 text-success ring-success/5' : 'bg-danger/10 text-danger ring-danger/5',
              )}
            >
              {isSuccess ? <CheckCircle2 className="h-11 w-11" aria-hidden /> : <XCircle className="h-11 w-11" aria-hidden />}
            </span>

            <h1 className={cn('mt-7 text-h1', isSuccess ? 'text-navy-900' : 'text-danger')}>{isSuccess ? 'Thank You!' : 'Payment Unsuccessful'}</h1>

            <div role="status" className="mx-auto mt-4 max-w-xl space-y-4 text-body-lg text-ink-700">
              {isSuccess ? (
                copy.successText.map((p, i) => (
                  <p key={i} lang={i === 1 ? 'hi' : undefined}>
                    {p}
                  </p>
                ))
              ) : (
                <p>{copy.failureText}</p>
              )}
            </div>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              {isSuccess ? (
                <>
                  <Button to="/signin" variant="secondary" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
                    Login Now
                  </Button>
                  <Button to="/" variant="outline" size="lg">
                    Back to Home
                  </Button>
                </>
              ) : (
                <>
                  {copy.failureAction && (
                    <Button to={copy.failureAction.to} variant="secondary" size="lg">
                      {copy.failureAction.label}
                    </Button>
                  )}
                  <Button to="/" variant="outline" size="lg">
                    Back to Home
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-x-6 gap-y-2 border-t border-line-200 bg-paper-alt px-6 py-5 text-small text-ink-500 sm:flex-row">
            <a href={site.phone.href} className="inline-flex items-center gap-2 font-semibold text-navy-700 hover:underline">
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone.display}
            </a>
            <a href={site.email.href} className="inline-flex min-w-0 items-center gap-2 font-semibold text-navy-700 hover:underline">
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <EmailText email={site.email.display} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
