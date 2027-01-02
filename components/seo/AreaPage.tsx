import Navbar from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import Testimonials from "@/components/sections/Testimonials";
import CallStrip from "./CallStrip";
import ServiceLinks from "./ServiceLinks";
import FAQBlock from "./FAQBlock";
import { AREAS_DATA, type Area } from "@/lib/areas";

export default function AreaPage({ area }: { area: Area }) {
  const others = AREAS_DATA.filter((a) => a.slug !== area.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Mittal Car Care",
    url: `https://www.mittalcarcare.com/car-service-${area.slug}`,
    telephone: "+91-96547-00404",
    address: { "@type": "PostalAddress", streetAddress: "S-5 Vrindavan Garden, Raj Bagh", addressLocality: "Sahibabad, Ghaziabad", addressRegion: "Uttar Pradesh", postalCode: "201006", addressCountry: "IN" },
    areaServed: { "@type": "Place", name: `${area.name}, ${area.region}` },
  };
  return (
    <>
      <Navbar />
      <main className="pt-[96px] sm:pt-[108px] bg-gray-50 min-h-screen">
        <div className="mx-auto max-w-[1100px] px-4 md:px-6 py-10">
          <nav className="text-sm text-gray-500 mb-4"><a href="/" className="hover:text-primary">Home</a> › Car service in {area.name}</nav>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Car Service &amp; Repair in {area.name}</h1>
          <p className="text-[16px] leading-relaxed text-gray-700 mb-6 max-w-3xl">{area.intro}</p>
          <CallStrip note="Free pickup & drop · Since 1993 · Rated 4.9★ on Google by 200+ customers" />

          <div className="grid gap-6 md:grid-cols-2 mt-10">
            <div className="rounded-2xl bg-white border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-2">How to reach us from {area.name}</h2>
              <p className="text-gray-600 text-[15px] leading-relaxed">{area.reach}</p>
              <p className="text-gray-600 text-[15px] mt-3"><b>Address:</b> S-5 Vrindavan Garden, Raj Bagh, Sahibabad, Ghaziabad, UP 201006</p>
              <p className="text-gray-600 text-[15px] mt-1"><b>Hours:</b> Mon, Wed–Sun 9:30 AM – 7:00 PM · Tuesday closed</p>
              <a href="https://www.google.com/maps?cid=4867404273702234050" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-primary hover:underline">Get directions on Google Maps →</a>
            </div>
            <div className="rounded-2xl bg-white border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-2">Popular with {area.name} customers</h2>
              <ul className="list-disc pl-5 text-gray-700 text-[15px] space-y-1">{area.popular.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="text-sm text-gray-500 mt-3">Near: {area.landmarks.join(" · ")}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b46bf] text-white p-6 mt-6">
            <h2 className="text-lg font-bold mb-1">Free pickup &amp; drop in {area.name}</h2>
            <p className="text-white/90 text-[15px]">Tell us a time on WhatsApp. Our driver collects your car, we share photos and the estimate before any work, and the car comes back cleaned after the job.</p>
          </div>

          <ServiceLinks title={`Services for ${area.name} car owners`} />
          <FAQBlock faqs={area.faqs} title={`Car service in ${area.name}: FAQs`} />

          <section className="py-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">We also serve</h2>
            <div className="flex flex-wrap gap-2">
              {others.map((o) => <a key={o.slug} href={`/car-service-${o.slug}`} className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary">{o.name}</a>)}
            </div>
          </section>
        </div>
        <Testimonials />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
