const SERVICES = [
  { label: "Car Service & Repair", href: "/services/car-services" },
  { label: "Denting & Painting", href: "/services/denting-painting" },
  { label: "Insurance Claims", href: "/services/insurance-claims" },
  { label: "Car AC Service & Repair", href: "/services/ac-service-repair" },
  { label: "PPF & Ceramic Coating", href: "/services/car-detailing" },
  { label: "Computer Car Scanning", href: "/services/car-inspections" },
  { label: "Car Accessories", href: "/services/car-accessories" },
  { label: "Car Spa & Cleaning", href: "/services/car-spa-cleaning" },
];

export default function ServiceLinks({ title = "Our services" }: { title?: string }) {
  return (
    <section className="py-8">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {SERVICES.map((s) => (
          <a key={s.href + s.label} href={s.href} className="rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm font-semibold text-gray-900 hover:border-primary hover:text-primary">
            {s.label} →
          </a>
        ))}
      </div>
    </section>
  );
}
