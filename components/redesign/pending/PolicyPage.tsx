import { AlertTriangle, ChevronDown, Mail, MapPin, Phone } from 'lucide-react-redesign';
import { POLICIES, type PolicyBlock, type PolicyDoc } from '@/lib/redesign/data/pending/policies';
import { site } from '@/lib/redesign/data/site';
import { PageHero } from '@/components/redesign/common/PageHero';
import { TableOfContents } from '@/components/redesign/blogs/TableOfContents';
import { EmailText } from '@/components/redesign/common/EmailText';

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === 'h') return <h3>{block.text}</h3>;
  if (block.type === 'p') return <p>{block.text}</p>;
  const List = block.type;
  return (
    <List>
      {block.items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </List>
  );
}

/**
 * Privacy Policy, Terms and Conditions and Refund Policy in the approved legal-page layout
 * (same structure as the redesigned Disclaimer). The wording comes verbatim from
 * lib/redesign/data/pending/policies.ts; every section is shown expanded and listed in the
 * "On this page" navigation.
 */
export default function PolicyPage({ slug }: { slug: PolicyDoc['slug'] }) {
  const doc = POLICIES[slug];
  const sections = doc.sections.map((s) => ({ ...s, id: slugify(s.title) }));
  const toc = [
    { id: 'overview', text: doc.overviewTitle, level: 2 as const },
    ...sections.map((s) => ({ id: s.id, text: s.title, level: 2 as const })),
    { id: 'policy-contact', text: doc.contact.title, level: 2 as const },
    ...(doc.closing ? [{ id: 'policy-changes', text: doc.closing.title, level: 2 as const }] : []),
  ];
  const phoneNumber = doc.contact.phone.match(/^[+\d-]+/)?.[0] ?? doc.contact.phone;
  const phoneNote = doc.contact.phone.slice(phoneNumber.length);

  return (
    <>
      <PageHero tone="light" breadcrumbs={[{ label: doc.title }]} eyebrow="Legal" title={doc.title} description={doc.overviewDescription} />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <TableOfContents items={toc} className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" />
          </aside>

          <div className="min-w-0 max-w-article">
            {/* Section list for phones and tablets */}
            <details className="group mb-8 rounded-xl border border-line-200 bg-white lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                On this page
                <ChevronDown className="h-5 w-5 shrink-0 text-navy-700 transition-transform duration-fast group-open:rotate-180" aria-hidden />
              </summary>
              <ol className="max-h-[50vh] space-y-1 overflow-y-auto border-t border-line-200 px-5 py-4 text-[0.9375rem]">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="block py-1.5 text-ink-700 hover:text-navy-700 hover:underline">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <section id="overview" aria-labelledby="overview-title" className="scroll-mt-28 rounded-2xl border border-line-200 bg-white p-6 shadow-sm sm:p-8">
              <span aria-hidden className="mb-5 block h-1 w-14 rounded-full bg-gradient-to-r from-navy-700 to-gold-400" />
              <h2 id="overview-title" className="text-h3">
                {doc.overviewTitle}
              </h2>
              <div className="prose-ps mt-4">
                {doc.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {doc.notice && (
                <div className="mt-6 flex gap-3 rounded-xl border-l-4 border-gold-400 bg-paper-warm p-5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden />
                  <div>
                    <p className="font-semibold text-ink-900">{doc.notice.title}</p>
                    <p className="mt-1 text-ink-700">{doc.notice.text}</p>
                  </div>
                </div>
              )}
            </section>

            <div className="prose-ps mt-4">
              {sections.map((s, i) => (
                <section key={s.id} aria-labelledby={s.id}>
                  <h2 id={s.id}>
                    <span className="mr-2 text-navy-500 tabular">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  {s.blocks.map((b, j) => (
                    <Block key={j} block={b} />
                  ))}
                </section>
              ))}
            </div>

            <section id="policy-contact" aria-labelledby="policy-contact-title" className="mt-14 scroll-mt-28 rounded-2xl border border-line-200 bg-paper-alt p-6 sm:p-8">
              <h2 id="policy-contact-title" className="text-h3">
                {doc.contact.title}
              </h2>
              <p className="mt-2 text-ink-500">{doc.contact.text}</p>
              <ul className="mt-5 grid gap-4 text-ink-700 sm:grid-cols-2">
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" aria-hidden />
                  <a href={`mailto:${doc.contact.email.toLowerCase()}`} className="min-w-0 font-semibold text-navy-700 hover:underline">
                    <EmailText email={doc.contact.email} />
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" aria-hidden />
                  <span>
                    <a href={site.phone.href} className="font-semibold text-navy-700 hover:underline">
                      {phoneNumber}
                    </a>
                    {phoneNote}
                  </span>
                </li>
                {doc.contact.office && (
                  <li className="flex gap-3 sm:col-span-2">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" aria-hidden />
                    <div>
                      <p className="font-semibold text-ink-900">{doc.contact.officeTitle}</p>
                      <address className="mt-1 not-italic">
                        {doc.contact.office.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </li>
                )}
              </ul>
            </section>

            {doc.closing && (
              <section id="policy-changes" aria-labelledby="policy-changes-title" className="mt-6 scroll-mt-28 rounded-2xl border border-line-200 bg-white p-6 sm:p-8">
                <h2 id="policy-changes-title" className="text-h3">
                  {doc.closing.title}
                </h2>
                <p className="mt-3 text-ink-700">{doc.closing.text}</p>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
