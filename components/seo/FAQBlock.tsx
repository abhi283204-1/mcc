export type FAQ = { q: string; a: string };

/** Visible FAQ list + FAQPage schema (Google and AI answers read this). Server component. */
export default function FAQBlock({ faqs, title = "Frequently Asked Questions" }: { faqs: FAQ[]; title?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="py-10">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">{title}</h2>
      <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-gray-900">
              <span>{f.q}</span>
              <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
