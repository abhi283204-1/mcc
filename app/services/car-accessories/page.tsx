import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import Testimonials from "@/components/sections/Testimonials";
import Areas from "@/components/sections/Areas";
import CallStrip from "@/components/seo/CallStrip";
import FAQBlock from "@/components/seo/FAQBlock";
import ServiceLinks from "@/components/seo/ServiceLinks";

export const metadata: Metadata = {
  title: "Car Accessories & Fitting in Sahibabad | Mittal Car Care",
  description: "Android screens, speakers, LED headlights and fog lamps, seat covers and 7D mats with professional fitting at Raj Bagh, Sahibabad, Ghaziabad. Call 96547 00404.",
  alternates: { canonical: "/services/car-accessories" },
};

const CATEGORIES = [
  { title: "Android screens & music systems", text: "Android touchscreens with GPS, Bluetooth, reverse camera and wireless CarPlay / Android Auto where supported, plus speakers and amplifiers. Neat wiring with the right harness for your car model – no cut wires." },
  { title: "LED headlights & fog lamps", text: "Projector LED headlamps, DRLs and fog lamps for brighter, safer night and fog driving. Fitted and aimed so they don’t blind oncoming traffic." },
  { title: "Seat covers", text: "Custom-fit leatherette seat covers for hatchbacks, sedans and SUVs in many colour and stitch options, fitted at the workshop." },
  { title: "Floor mats & cabin care", text: "7D / 3D floor mats and boot mats cut for your exact model, plus steering covers, sunshades and other cabin accessories." },
  { title: "Reverse camera & parking sensors", text: "Rear cameras and parking sensors to make tight Delhi NCR parking easier and safer." },
  { title: "Body kits & upgrades", text: "Bumpers, grilles and full facelift conversions – see our body type conversion work for older cars made to look new." },
];

const PHOTOS = [
  { src: "/images/ba-scorpio-led-upgrade.jpg", alt: "Mahindra Scorpio LED headlight and fog lamp upgrade at Mittal Car Care, Sahibabad" },
  { src: "/images/acc-nexon-led-upgrade.jpg", alt: "Tata Nexon LED fog lamp upgrade at Mittal Car Care, Sahibabad" },
  { src: "/images/ba-creta-seat-covers.jpg", alt: "Hyundai Creta seat covers fitted at Mittal Car Care, Sahibabad" },
  { src: "/images/acc-syros-seat-covers.jpg", alt: "Kia Syros seat covers fitted at Mittal Car Care, Sahibabad" },
  { src: "/images/acc-mats-victor-gfx.jpg", alt: "Custom-fit floor and boot mats fitted at Mittal Car Care, Sahibabad" },
];

const FAQS = [
  { q: "Do you fit accessories for all car models?", a: "Yes. We fit accessories for all major brands – Maruti Suzuki, Hyundai, Tata, Mahindra, Kia, Toyota, Honda, MG and more – using the correct frame, harness or mount for your model." },
  { q: "Will fitting an Android screen or LED lights affect my car’s warranty or battery?", a: "We use plug-and-play harnesses wherever available, so the original wiring is not cut. We check the battery and load before fitting and explain anything that could affect warranty before we start." },
  { q: "How long does fitting take?", a: "Most Android screens, seat covers and mats are fitted within 2–4 hours. LED headlight and fog lamp upgrades usually take half a day, depending on the car." },
  { q: "Can I bring an accessory I bought online?", a: "Yes, we can fit accessories you already have, after checking they are the right fit for your car." },
  { q: "Do you give a warranty on accessories?", a: "Accessories carry the brand’s warranty, and we stand behind our fitting work. Ask us on WhatsApp for the exact warranty on the product you choose." },
];

export default function CarAccessoriesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[96px] sm:pt-[108px] bg-gray-50 min-h-screen">
        <div className="mx-auto max-w-[1100px] px-4 md:px-6 py-10">
          <nav className="text-sm text-gray-500 mb-4"><a href="/" className="hover:text-primary">Home</a> › Car accessories</nav>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Car Accessories &amp; Fitting in Sahibabad, Delhi NCR</h1>
          <p className="text-[16px] leading-relaxed text-gray-700 mb-6 max-w-3xl">
            Upgrade your car at the same workshop that services it. Mittal Car Care supplies and fits Android screens, speakers, LED lights,
            seat covers and mats for every major brand, with clean wiring and no damage to your car’s original fittings.
          </p>
          <CallStrip note="Send your car model on WhatsApp for options and prices · Fitting at our Raj Bagh workshop" />

          <section className="py-10">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">What we fit</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {CATEGORIES.map((c) => (
                <div key={c.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                  <p className="text-[15px] text-gray-600 leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm"><a href="/services/body-type-conversion" className="font-semibold text-primary hover:underline">See body type conversion work →</a></p>
          </section>

          <section className="py-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">Recent accessory jobs</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {PHOTOS.map((p) => (
                <div key={p.src} className="overflow-hidden rounded-xl bg-gray-900 aspect-[3/4]">
                  <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </section>

          <FAQBlock faqs={FAQS} title="Car accessories: FAQs" />
          <ServiceLinks title="Other services" />
        </div>
        <Testimonials />
        <Areas />
      </main>
      <Footer />
    </>
  );
}
