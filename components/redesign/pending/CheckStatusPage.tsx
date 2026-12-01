'use client';

import { useState } from 'react';
import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle, Clock, HelpCircle, Loader2, Search, Send } from 'lucide-react-redesign';
import axiosServer from '@/lib/axiosServer';
import { PageHero } from '@/components/redesign/common/PageHero';
import { Button } from '@/components/redesign/common/Button';
import { TextField } from '@/components/redesign/forms/Field';
import { cn } from '@/lib/redesign/utils/cn';

/* Static copy below is the original page's text, unchanged. */
const STAGES = [
  { icon: Clock, title: 'Application Received', subtitle: 'First stage of processing', text: 'Your application has been received and is awaiting review. This typically takes 1-2 weeks.' },
  { icon: Clock, title: 'In Process', subtitle: 'Application under review', text: 'Your application is being processed and reviewed. This stage typically takes 4-6 weeks.' },
  { icon: CheckCircle, title: 'Approved & Shipped', subtitle: 'Final stage', text: 'Your passport has been approved, printed, and shipped. You should receive it within 1-2 weeks.' },
];

const STATUS_INFO = [
  {
    icon: CheckCircle,
    tone: 'navy',
    title: 'Application Received',
    text: 'Your application has been received and is in the initial processing queue. During this stage, your payment is processed and your application is prepared for review.',
  },
  {
    icon: CheckCircle,
    tone: 'navy',
    title: 'In Process',
    text: 'Your application is being reviewed by a passport specialist. They will verify your identity, citizenship, and ensure all required documents are in order. This is typically the longest stage of the process.',
  },
  {
    icon: AlertTriangle,
    tone: 'warning',
    title: 'Additional Information Required',
    text: 'Additional documentation or information is needed to process your application. You will be contacted directly with specific instructions on what is needed and how to provide it.',
  },
  {
    icon: CheckCircle,
    tone: 'gold',
    title: 'Approved',
    text: 'Your passport application has been approved. Your passport is being printed and prepared for shipping.',
  },
  {
    icon: CheckCircle,
    tone: 'success',
    title: 'Shipped',
    text: 'Your passport has been shipped. If you selected standard delivery, it will arrive via USPS First Class Mail. If you paid for expedited delivery, you will receive a tracking number.',
  },
] as const;

const PROCESSING = [
  { label: 'Routine Service:', value: '8-11 weeks', width: '75%' },
  { label: 'Expedited Service:', value: '5-7 weeks', width: '60%' },
];

const infoTone = {
  navy: 'border-navy-100 bg-navy-50 text-navy-700',
  warning: 'border-warning/30 bg-warning/5 text-warning',
  gold: 'border-gold-400/40 bg-gold-100/50 text-gold-700',
  success: 'border-success/25 bg-success/5 text-success',
};

/**
 * Check Application Status — redesigned presentation of app/(legacy)/check-application-status.
 * Validation, the POST /check-status-by-mobile request and the result fields are unchanged.
 */
export default function CheckStatusPage() {
  const [mobileNumber, setMobileNumber] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- response shape is defined by the backend
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError('');
    setResult(null);

    // ✅ Validation
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      setError('Enter valid 10 digit mobile number');
      return;
    }

    if (!lastName.trim()) {
      setError('Last name is required');
      return;
    }

    if (!dob) {
      setError('Date of birth is required');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await axiosServer.post(
        '/check-status-by-mobile',
        {
          mobile: mobileNumber,
          last_name: lastName,
          dob: dob,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        },
      );

      setResult(res.data.data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stage = result?.current_stage;

  return (
    <>
      <PageHero
        tone="soft"
        breadcrumbs={[{ label: 'Check Application Status' }]}
        eyebrow="Application status"
        title="Check Application Status"
        description="Track the status of your passport application"
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* Lookup form + result */}
          <div className="space-y-6">
            <section aria-labelledby="track-title" className="rounded-2xl border border-line-200 bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                  <Search className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 id="track-title" className="text-h3">
                    Track Your Application
                  </h2>
                  <p className="mt-1 text-ink-500">Enter your application details to check the status</p>
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-6 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-small font-medium text-danger">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {error}
                </p>
              )}

              <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
                <TextField
                  id="mobile-number"
                  label="Mobile Number"
                  required
                  placeholder="Enter your mobile number"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
                <div className="grid gap-5 md:grid-cols-2">
                  <TextField
                    id="last-name"
                    label="Last Name"
                    required
                    placeholder="Enter your last name"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                  <TextField
                    id="dob"
                    label="Date of Birth"
                    required
                    type="date"
                    autoComplete="bday"
                    value={dob}
                    max={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </div>

                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting || !mobileNumber?.trim() || !lastName?.trim() || !dob}
                  iconLeft={isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                >
                  {isSubmitting ? 'Sending...' : 'Check Status'}
                </Button>
              </form>
            </section>

            <div aria-live="polite">
              {result && (
                <section aria-labelledby="result-title" className="overflow-hidden rounded-2xl border border-line-200 bg-white shadow-md">
                  <span aria-hidden className="block h-1 w-full bg-gradient-to-r from-navy-700 to-gold-400" />
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                        <CheckCircle className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <h2 id="result-title" className="text-h3">
                          Application Result
                        </h2>
                        <p className="mt-1 text-ink-500">Status details based on your mobile number</p>
                      </div>
                    </div>

                    <dl className="mt-6 grid gap-4 rounded-xl border border-line-200 bg-paper-alt p-5 sm:grid-cols-2">
                      <div className="min-w-0">
                        <dt className="text-small font-semibold text-ink-500">Name:</dt>
                        <dd className="mt-0.5 break-words font-semibold text-ink-900">{result.customer_name || 'N/A'}</dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-small font-semibold text-ink-500">Mobile:</dt>
                        <dd className="mt-0.5 font-semibold text-ink-900 tabular">{result.mobile}</dd>
                      </div>
                    </dl>

                    {stage && (
                      <div className="mt-4 rounded-xl border border-line-200 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="flex items-center gap-2 text-small font-bold tracking-wide text-navy-700">
                            <CheckCircle className={cn('h-4 w-4 shrink-0', stage.completed ? 'text-success' : 'text-warning')} aria-hidden />
                            {stage.title?.replace(/_/g, ' ').toUpperCase()}
                          </h3>
                          <span className="rounded-full bg-navy-50 px-3 py-1 text-small text-ink-700 tabular">{stage.formatted_date || 'Pending'}</span>
                        </div>
                        <p className="mt-3 text-ink-700">{stage.description || 'No description available'}</p>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Stages overview */}
          <aside aria-label="Application stages" className="space-y-4">
            {STAGES.map((s, i) => (
              <div key={s.title} className="flex gap-4 rounded-2xl border border-line-200 bg-white p-5 shadow-xs">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow text-navy-500">Stage {i + 1}</p>
                  <h3 className="mt-1 text-h3">{s.title}</h3>
                  <p className="text-small text-ink-500">{s.subtitle}</p>
                  <p className="mt-2 text-ink-700">{s.text}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>

        {/* Status information */}
        <section aria-labelledby="status-info-title" className="mt-12 rounded-2xl border border-line-200 bg-paper-alt p-6 sm:p-8 lg:mt-16 lg:p-10">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-700 shadow-xs">
              <HelpCircle className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 id="status-info-title" className="text-h2">
                Status Information
              </h2>
              <p className="mt-1 text-ink-500">Understanding your application status</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {STATUS_INFO.map((s) => (
              <div key={s.title} className="rounded-xl border border-line-200 bg-white p-5">
                <h3 className="flex items-center gap-2 font-semibold text-ink-900">
                  <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full border', infoTone[s.tone])}>
                    <s.icon className="h-4 w-4" aria-hidden />
                  </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-ink-700">{s.text}</p>
              </div>
            ))}

            <div className="rounded-xl border border-navy-100 bg-navy-50 p-5">
              <h3 className="font-semibold text-navy-900">Current Processing Times</h3>
              <dl className="mt-4 space-y-4">
                {PROCESSING.map((p) => (
                  <div key={p.label} className="grid gap-2 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-center">
                    <dt className="font-semibold text-ink-700">{p.label}</dt>
                    <dd className="flex items-center gap-3">
                      <span aria-hidden className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
                        <span className="block h-full rounded-full bg-navy-700" style={{ width: p.width }} />
                      </span>
                      <span className="shrink-0 text-small font-semibold text-ink-900 tabular">{p.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-line-200 pt-6 sm:flex-row">
            <Button to="/contact" variant="primary" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
              Contact Support
            </Button>
            <Button to="/faq" variant="outline" size="lg">
              View FAQs
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
