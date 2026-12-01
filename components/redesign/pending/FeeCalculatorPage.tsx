'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Calculator, IndianRupee, RotateCcw } from 'lucide-react-redesign';
import { PageHero } from '@/components/redesign/common/PageHero';
import { Button } from '@/components/redesign/common/Button';
import { ChoiceGroup, SelectField } from '@/components/redesign/forms/Field';

/*
 * Passport Fee Calculator — redesigned presentation of app/(legacy)/feeCalculator.
 * The fee table, option lists, visibility rules, field resets and the calculation are the
 * original page's code, unchanged. Amounts are the government fees configured in the original.
 */
interface FeeData {
  service_gov_amount: number;
  service_charges: number;
  service_gst: number;
  service_total_amount: number;
}

interface FormData {
  applicationType: string;
  serviceType: string;
  ageGroup: string;
  bookletPages: string;
  validity: string;
  scheme: string;
}

const feeConfig = {
  '18_above': {
    '36': { NP: 2500, TP: 5000 },
    '60': { NP: 3500, TP: 6000 },
  },

  '15_18': {
    '5_year': {
      NP: 1750,
      TP: 4250,
    },

    till_18: {
      '36': { NP: 2500, TP: 5000 },
      '60': { NP: 3500, TP: 6000 },
    },
  },

  below_15: {
    NP: 1750,
    TP: 4250,
  },
} as const;

const applicationTypeOptions = [{ value: 'passport', label: 'Passport' }];
const serviceTypeOptions = [{ value: 'fresh', label: 'Fresh Passport' }];

const ageOptions = [
  { value: '18_above', label: '18 Years & Above' },
  { value: '15_18', label: '15–18 Years' },
  { value: 'below_15', label: 'Below 15 Years' },
];

const bookletOptions = [
  { value: '36', label: '36 Pages' },
  { value: '60', label: '60 Pages' },
];

const validityOptions = [
  {
    value: '5_year',
    label: '5 Years Validity / Till Age 18',
  },
  {
    value: 'till_18',
    label: '10 Years Validity',
  },
];

const schemeOptions = [
  { value: 'NP', label: 'Normal' },
  { value: 'TP', label: 'Tatkal' },
];

const labelOf = (options: Array<{ value: string; label: string }>, value: string) => options.find((o) => o.value === value)?.label;

export default function FeeCalculatorPage() {
  const initialState: FormData = {
    applicationType: '',
    serviceType: '',
    ageGroup: '',
    bookletPages: '',
    validity: '',
    scheme: '',
  };

  const [formData, setFormData] = useState(initialState);
  const [fee, setFeeData] = useState<FeeData | null>(null);
  const [error, setError] = useState('');

  // On one-column layouts the result sits below the form: bring it into view once calculated
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (fee && window.matchMedia('(max-width: 1023px)').matches) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [fee]);

  const showServiceType = formData.applicationType === 'passport';
  const showAge = !!formData.serviceType;
  const showValidity = formData.ageGroup === '15_18';

  const showBooklet = formData.ageGroup === '18_above' || (formData.ageGroup === '15_18' && formData.validity === 'till_18');

  const showScheme = useMemo(() => {
    if (formData.ageGroup === '18_above') {
      return !!formData.bookletPages;
    }

    if (formData.ageGroup === '15_18') {
      return formData.validity === 'till_18' ? !!formData.bookletPages : !!formData.validity;
    }

    return formData.ageGroup === 'below_15';
  }, [formData]);

  const canCalculate = useMemo(() => {
    if (!formData.applicationType || !formData.serviceType || !formData.ageGroup) {
      return false;
    }

    if (formData.ageGroup === '18_above') {
      return !!formData.bookletPages && !!formData.scheme;
    }

    if (formData.ageGroup === '15_18') {
      if (formData.validity === '5_year') {
        return !!formData.scheme;
      }

      return !!formData.validity && !!formData.bookletPages && !!formData.scheme;
    }

    if (formData.ageGroup === 'below_15') {
      return !!formData.scheme;
    }

    return false;
  }, [formData]);

  const updateField = (key: keyof FormData, value: string) => {
    setFeeData(null);

    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      switch (key) {
        case 'applicationType':
          updated.serviceType = '';
          updated.ageGroup = '';
          updated.bookletPages = '';
          updated.validity = '';
          updated.scheme = '';
          break;

        case 'serviceType':
          updated.ageGroup = '';
          updated.bookletPages = '';
          updated.validity = '';
          updated.scheme = '';
          break;

        case 'ageGroup':
          updated.bookletPages = '';
          updated.validity = '';
          updated.scheme = '';
          break;

        case 'validity':
          updated.bookletPages = '';
          updated.scheme = '';
          break;

        case 'bookletPages':
          updated.scheme = '';
          break;
      }

      return updated;
    });
  };

  const getFeeAmount = () => {
    const { ageGroup, validity, bookletPages, scheme } = formData;

    if (!scheme) return 0;

    switch (ageGroup) {
      case '18_above':
        return feeConfig['18_above'][bookletPages as keyof (typeof feeConfig)['18_above']]?.[scheme as 'NP' | 'TP'];

      case '15_18':
        if (validity === '5_year') {
          return feeConfig['15_18']['5_year'][scheme as 'NP' | 'TP'];
        }

        return feeConfig['15_18']['till_18'][bookletPages as '36' | '60']?.[scheme as 'NP' | 'TP'];

      case 'below_15':
        return feeConfig['below_15'][scheme as 'NP' | 'TP'];

      default:
        return 0;
    }
  };

  const clearAll = () => {
    setFeeData(null);
    setFormData(initialState);
  };

  const handleSubmit = () => {
    const amount = getFeeAmount();

    if (!amount) {
      setError('Invalid fee selection');
      return;
    }

    setFeeData({
      service_gov_amount: amount,
      service_charges: 0,
      service_gst: 0,
      service_total_amount: amount,
    });
  };

  // Read-only summary of the current selection (labels from the option lists above)
  const summary = [
    { label: 'Application Type', value: labelOf(applicationTypeOptions, formData.applicationType) },
    { label: 'Type of Service', value: labelOf(serviceTypeOptions, formData.serviceType) },
    { label: 'Applicant Age', value: labelOf(ageOptions, formData.ageGroup) },
    { label: 'Validity', value: showValidity ? labelOf(validityOptions, formData.validity) : undefined, hidden: !showValidity },
    { label: 'Number of Pages', value: showBooklet ? labelOf(bookletOptions, formData.bookletPages) : undefined, hidden: !showBooklet },
    { label: 'Scheme', value: labelOf(schemeOptions, formData.scheme) },
  ].filter((r) => !r.hidden);

  return (
    <>
      <PageHero
        tone="navy"
        breadcrumbs={[{ label: 'Passport Fee Calculator' }]}
        eyebrow="Fee calculator"
        title="Passport Fee Calculator"
        description="Instantly calculate applicable passport fees based on applicant details and service type"
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
          <form
            className="rounded-2xl border border-line-200 bg-white p-6 shadow-md sm:p-8"
            aria-labelledby="fee-form-title"
            onSubmit={(e) => {
              e.preventDefault();
              if (canCalculate) handleSubmit();
            }}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                <Calculator className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 id="fee-form-title" className="text-h3">
                  Applicant details
                </h2>
                <p className="mt-1 text-small text-ink-500">Fields marked * are required. More options appear as you choose.</p>
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-6 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 text-small font-medium text-danger">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {error}
              </p>
            )}

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <SelectField
                id="fee-application-type"
                label="Application Type"
                required
                placeholder="Select Application Type"
                options={applicationTypeOptions}
                value={formData.applicationType}
                onChange={(e) => updateField('applicationType', e.target.value)}
              />
              {showServiceType && (
                <SelectField
                  id="fee-service-type"
                  label="Type of Service"
                  required
                  placeholder="Select Service Type"
                  options={serviceTypeOptions}
                  value={formData.serviceType}
                  onChange={(e) => updateField('serviceType', e.target.value)}
                />
              )}
            </div>

            <div className="mt-6 space-y-6 border-t border-line-200 pt-6 empty:hidden">
              {showAge && (
                <ChoiceGroup
                  name="fee-age"
                  legend="Applicant Age"
                  required
                  columns={3}
                  options={ageOptions}
                  value={formData.ageGroup}
                  onChange={(v) => updateField('ageGroup', v)}
                />
              )}

              {showBooklet && (
                <ChoiceGroup
                  name="fee-booklet"
                  legend="Number of Pages"
                  required
                  options={bookletOptions}
                  value={formData.bookletPages}
                  onChange={(v) => updateField('bookletPages', v)}
                />
              )}

              {showValidity && (
                <ChoiceGroup
                  name="fee-validity"
                  legend="Validity"
                  required
                  options={validityOptions}
                  value={formData.validity}
                  onChange={(v) => updateField('validity', v)}
                />
              )}

              {showScheme && (
                <ChoiceGroup
                  name="fee-scheme"
                  legend="Scheme"
                  required
                  options={schemeOptions}
                  value={formData.scheme}
                  onChange={(v) => updateField('scheme', v)}
                />
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button type="submit" variant="secondary" size="lg" className="sm:min-w-[200px]" disabled={!canCalculate}>
                Calculate Fee
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={clearAll} iconLeft={<RotateCcw className="h-4 w-4" aria-hidden />}>
                Clear
              </Button>
            </div>
          </form>

          {/* Result */}
          <aside aria-labelledby="fee-result-title" className="overflow-hidden rounded-2xl border border-line-200 bg-paper-alt lg:sticky lg:top-28">
            <div className="p-6 sm:p-8">
              <h2 id="fee-result-title" className="text-h3">
                Fee summary
              </h2>
              <dl className="mt-5 divide-y divide-line-200 text-[0.9375rem]">
                {summary.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-ink-500">{r.label}</dt>
                    <dd className="text-right font-semibold text-ink-900">{r.value ?? <span className="font-normal text-ink-400">—</span>}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div ref={resultRef} aria-live="polite" className="border-t border-line-200 bg-white p-6 sm:p-8">
              {fee ? (
                <div className="rounded-xl border border-success/30 bg-success/5 p-5">
                  <p className="flex items-center gap-2 text-small font-semibold text-success">
                    <IndianRupee className="h-4 w-4" aria-hidden />
                    Government Fees :
                  </p>
                  <p className="mt-1 text-h1 text-ink-900 tabular">₹{fee.service_gov_amount.toLocaleString('en-IN')}</p>
                </div>
              ) : (
                <p className="text-small text-ink-500">Complete the required fields and select Calculate Fee to see the fee.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
