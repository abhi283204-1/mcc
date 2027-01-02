const WA = "https://wa.me/919654700404?text=" + encodeURIComponent("Hi Mittal Car Care, I want to book a car service.");

export default function CallStrip({ note }: { note?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href="tel:+919654700404" className="inline-flex items-center gap-2 rounded-xl bg-[#0b46bf] px-5 py-3 font-semibold text-white hover:opacity-90">
        📞 Call 96547 00404
      </a>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white hover:opacity-90">
        WhatsApp us
      </a>
      <a href="/select-car" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-900 hover:bg-gray-50">
        Book online
      </a>
      {note && <span className="w-full text-sm text-gray-500">{note}</span>}
    </div>
  );
}
